"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { STROKES, TWO, type Pt } from "@/lib/mark";

export type Finish = "chrome" | "ink" | "paint" | "glass";
export type MarkMode = "hero" | "services" | "pick" | "play";
export type MarkProps = {
  mode: MarkMode;
  /** 0 to 1 scroll position for the hero and services modes. */
  progress?: MotionValue<number>;
  /** Highlighted strokes in pick mode. */
  picked?: number[];
  finish?: Finish;
  fold?: number;
  spread?: number;
  active: boolean;
  onReady?: () => void;
};

const CX = 68.5;
const CY = 37;
const U = 20;
const OPTIC = new THREE.Color("#d3f52c");
const FINISH: Record<Finish, { color: THREE.Color; metalness: number; roughness: number; transmission: number }> = {
  chrome: { color: new THREE.Color("#e9ebe8"), metalness: 1, roughness: 0.15, transmission: 0 },
  ink: { color: new THREE.Color("#1a1d1b"), metalness: 0.9, roughness: 0.3, transmission: 0 },
  paint: { color: new THREE.Color("#d3f52c"), metalness: 0, roughness: 0.22, transmission: 0 },
  glass: { color: new THREE.Color("#eef3ec"), metalness: 0, roughness: 0.06, transmission: 1 },
};

const clamp = THREE.MathUtils.clamp;
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Extrudes one stroke, then shears it in depth so the M folds like sheet metal. */
function buildPart(pts: Pt[], fold: number, depth: number) {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2((x - cx) / U, -(y - cy) / U)));
  const bevel = 0.045;
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 4 });
  geo.translate(0, 0, -depth / 2);
  if (fold) {
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) * U + cx;
      // Zigzag: out at the edges, back at the joints, forward in the middle.
      const d = Math.abs(x - 50);
      const z = d < 25 ? 1 - d / 25 : (d - 25) / 25;
      pos.setZ(i, pos.getZ(i) + (z - 0.4) * fold);
    }
  }
  geo.computeVertexNormals();
  const out = toCreasedNormals(geo, 0.55);
  // Pillow the flat faces: lean each normal outward so reflections sweep across the metal.
  out.computeBoundingBox();
  const size = out.boundingBox!.getSize(new THREE.Vector3());
  const n = new THREE.Vector3();
  for (let i = 0; i < out.attributes.normal.count; i++) {
    n.fromBufferAttribute(out.attributes.normal, i);
    if (Math.abs(n.z) < 0.5) continue;
    n.x += (out.attributes.position.getX(i) / size.x) * 0.5;
    n.y += (out.attributes.position.getY(i) / size.y) * 0.62;
    n.normalize();
    out.attributes.normal.setXYZ(i, n.x, n.y, n.z);
  }
  return { geo: out, home: new THREE.Vector3((cx - CX) / U, -(cy - CY) / U, 0) };
}

function Sculpture({ mode, progress, picked, finish = "chrome", fold = 0.95, spread = 0, onReady }: Omit<MarkProps, "active">) {
  const root = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Mesh | null)[]>([]);
  const two = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const spin = useRef({ y: 0, x: 0, vy: 0, vx: 0, down: false, px: 0, py: 0 });
  const smoothed = useRef(progress?.get() ?? 0);
  const frames = useRef(0);
  const { camera, gl, viewport, size } = useThree();

  const strokes = useMemo(() => STROKES.map((s) => buildPart(s.pts, fold, 0.62)), [fold]);
  const raised = useMemo(() => buildPart(TWO, 0, 0.5), []);
  useEffect(() => () => strokes.forEach((s) => s.geo.dispose()), [strokes]);
  useEffect(() => () => raised.geo.dispose(), [raised]);

  const mats = useMemo(() => STROKES.map(() => new THREE.MeshPhysicalMaterial({ ior: 1.45, thickness: 1.2, envMapIntensity: 1.1 })), []);
  const twoMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: OPTIC, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.9 }), []);
  useLayoutEffect(() => {
    const f = FINISH[finish];
    mats.forEach((m) => {
      m.color.copy(f.color);
      m.metalness = f.metalness;
      m.roughness = f.roughness;
      m.transmission = f.transmission;
      m.needsUpdate = true;
    });
  }, [finish, mats]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        pointer.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.current.ty = (e.clientY / window.innerHeight) * 2 - 1;
      }
      const s = spin.current;
      if (s.down) {
        s.vy = (e.clientX - s.px) * 0.009;
        s.vx = (e.clientY - s.py) * 0.006;
        s.px = e.clientX;
        s.py = e.clientY;
        s.y += s.vy;
        s.x = clamp(s.x + s.vx, -0.7, 0.7);
      }
    };
    const down = (e: PointerEvent) => {
      if (mode !== "play") return;
      Object.assign(spin.current, { down: true, px: e.clientX, py: e.clientY });
    };
    const up = () => void (spin.current.down = false);
    const el = gl.domElement;
    window.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [gl, mode]);

  useFrame(({ clock }, rawDt) => {
    if (!root.current || !two.current) return;
    if (++frames.current === 3) onReady?.();
    const dt = Math.min(rawDt, 0.05);
    const k = (rate: number) => 1 - Math.exp(-rate * dt);
    const t = clock.elapsedTime;
    const ptr = pointer.current;
    ptr.x += (ptr.tx - ptr.x) * k(4);
    ptr.y += (ptr.ty - ptr.y) * k(4);
    smoothed.current += ((progress?.get() ?? 0) - smoothed.current) * k(9);
    const p = smoothed.current;
    const portrait = size.width < size.height;
    const g = root.current;

    let explode = spread;
    let weights = [0, 0, 0, 0];
    let twoIn = 1;

    if (mode === "hero") {
      const fly = smooth(0.08, 1, p);
      const fit = Math.min(1, viewport.width / (portrait ? 7.7 : 11));
      const s = portrait ? Math.min(0.98 * fit, 0.62) : 0.88 * fit;
      const bx = portrait ? 0 : viewport.width * 0.165;
      const by = portrait ? viewport.height * 0.235 : viewport.height * 0.07;
      g.scale.setScalar(s);
      // Line the open notch at the top of the M up with the camera, then fly through it.
      const notchX = ((50 - CX) / U) * s;
      const notchY = (-(14 - CY) / U) * s;
      g.position.set(THREE.MathUtils.lerp(bx, -notchX, smooth(0.05, 0.6, p)), THREE.MathUtils.lerp(by, -notchY, smooth(0.05, 0.6, p)) + Math.sin(t * 0.8) * 0.07 * (1 - fly), 0);
      g.rotation.set(0.1 + ptr.y * 0.2 * (1 - fly) + Math.sin(t * 0.5) * 0.02, (-0.5 + ptr.x * 0.42 + Math.sin(t * 0.35) * 0.06) * (1 - smooth(0.1, 0.65, p)), (1 - fly) * -0.02);
      camera.position.z = THREE.MathUtils.lerp(14, -1.4, Math.pow(fly, 1.25));
      explode = smooth(0.35, 0.9, p) * 0.55;
      twoIn = 1;
    } else if (mode === "services") {
      // 0 intro, 1 to 4 the services, 5 reassembled.
      const x = p * 6 - 0.5;
      explode = smooth(0.2, 0.9, x) * (1 - smooth(4.55, 5.1, x));
      weights = weights.map((_, i) => smooth(i + 0.45, i + 0.85, x) * (1 - smooth(i + 1.4, i + 1.8, x)));
      if (explode > 0) weights[3] = smooth(3.45, 3.85, x) * (1 - smooth(4.5, 4.9, x));
      twoIn = 1 - smooth(0.1, 0.6, x) + smooth(4.8, 5.35, x);
      const fit = Math.min(1, viewport.width / (portrait ? 8.6 : 13));
      g.scale.setScalar((portrait ? 0.92 : 0.86) * fit);
      // Without the ², the M alone should sit in the middle of its space.
      const recentre = 0.925 * g.scale.x * explode;
      g.position.set((portrait ? 0 : viewport.width * 0.225) + recentre, (portrait ? viewport.height * 0.2 : 0) + Math.sin(t * 0.7) * 0.06, 0);
      g.rotation.set(0.08 + ptr.y * 0.12, -0.55 + ptr.x * 0.25 + smooth(0, 5.4, x) * 0.75, 0);
    } else if (mode === "pick") {
      explode = 0.42;
      weights = weights.map((_, i) => (picked?.includes(i) ? 1 : 0));
      const fit = Math.min(1, viewport.width / 10.4);
      g.scale.setScalar(0.98 * fit);
      g.position.y = Math.sin(t * 0.8) * 0.06;
      g.rotation.set(0.08 + ptr.y * 0.14, -0.38 + ptr.x * 0.35, 0);
    } else {
      const s = spin.current;
      if (!s.down) {
        s.vy *= 1 - k(1.6);
        s.y += s.vy + dt * 0.12;
        s.x += (0 - s.x) * k(1.2);
      }
      const fit = Math.min(1, viewport.width / 8.4);
      g.scale.setScalar(1.05 * fit);
      g.rotation.set(0.12 + s.x, -0.5 + s.y, 0);
    }

    parts.current.forEach((mesh, i) => {
      if (!mesh) return;
      const home = strokes[i].home;
      const w = weights[i];
      const wide = mode === "hero" ? 1.7 : 0.62;
      const ease = mode === "play" ? k(14) : k(8);
      mesh.position.x += (home.x + (i - 1.5) * wide * explode - mesh.position.x) * ease;
      mesh.position.y += (home.y + w * 0.35 - mesh.position.y) * ease;
      mesh.position.z += (w * 1.5 - (mode === "services" ? explode * (1 - w) * 0.35 : 0) - mesh.position.z) * ease;
      mesh.rotation.y += ((mode === "services" || mode === "pick" ? w * -0.25 : 0) - mesh.rotation.y) * ease;
      if (mode === "services" || mode === "pick") {
        const f = FINISH[finish];
        const m = mats[i];
        m.color.lerpColors(f.color, OPTIC, w);
        m.metalness = THREE.MathUtils.lerp(f.metalness, 0.05, w);
        m.roughness = THREE.MathUtils.lerp(f.roughness, 0.26, w);
      }
    });

    const both = mode === "pick" ? ((picked?.length ?? 0) === 2 ? 1 : 0) : twoIn;
    const m = two.current;
    const target = clamp(both, 0, 1);
    const sc = m.scale.x + (Math.max(0.0001, target) - m.scale.x) * k(9);
    m.scale.setScalar(sc);
    m.position.x += (raised.home.x + explode * (mode === "hero" ? 3 : 1.1) - m.position.x) * k(8);
    m.position.y = raised.home.y + (1 - sc) * 1.4;
    m.rotation.y = (1 - sc) * 3;
  });

  return (
    <group ref={root}>
      {strokes.map((s, i) => (
        <mesh key={i} ref={(el) => void (parts.current[i] = el)} geometry={s.geo} material={mats[i]} position={s.home} />
      ))}
      <mesh ref={two} geometry={raised.geo} material={twoMat} position={raised.home} />
    </group>
  );
}

/** A photo studio in code: soft boxes, black flags and one strip of colour for the metal to reflect. */
function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#8d908c"]} />
      <Lightformer form="rect" intensity={6} position={[0, 7, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[14, 6, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={4} position={[-7, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[5, 10, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={3.2} position={[-2.2, 2.4, 8]} rotation={[0.2, Math.PI, 0.25]} scale={[2.6, 9, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={2.4} position={[4.6, 0.5, 7]} rotation={[0, Math.PI, 0.2]} scale={[1.1, 12, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={0.01} position={[-5.4, 0, 6]} rotation={[0, Math.PI, 0]} scale={[2.2, 14, 1]} color="#000000" />
      <Lightformer form="rect" intensity={0.01} position={[1.6, -1, 8]} rotation={[0, Math.PI, -0.15]} scale={[2.4, 12, 1]} color="#000000" />
      <Lightformer form="rect" intensity={2.4} position={[8, 0, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[2, 9, 1]} color="#d6f53a" />
      <Lightformer form="rect" intensity={0.02} position={[0, -5, 3]} rotation={[-Math.PI / 2, 0, 0]} scale={[18, 9, 1]} color="#050605" />
    </Environment>
  );
}

export default function MarkCanvas({ active, ...props }: MarkProps) {
  const [dpr, setDpr] = useState(1.5);
  const canvas = useRef<HTMLCanvasElement>(null) as MutableRefObject<HTMLCanvasElement>;
  return (
    <Canvas
      ref={canvas}
      dpr={[1, dpr]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 14], fov: 32, near: 0.05, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping }}
      style={{ touchAction: "pan-y" }}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} flipflops={2} onFallback={() => setDpr(1)}>
        <directionalLight position={[3, 6, 8]} intensity={1.1} />
        <Studio />
        <Sculpture {...props} />
      </PerformanceMonitor>
    </Canvas>
  );
}
