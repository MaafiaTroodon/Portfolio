"use client";

import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { MarkProps } from "./MarkCanvas";

const MarkCanvas = dynamic(() => import("./MarkCanvas"), { ssr: false });

function canRender() {
  try {
    // Software-drawn 3D is slower than the still, so those devices keep the still.
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData || (nav.deviceMemory && nav.deviceMemory <= 2)) return false;
    return !!document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  } catch {
    return false;
  }
}

class Guard extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Shows a still render of the sculpture at once, then swaps in the live one.
 * The still remains when WebGL is missing or lost, data saver is on or motion is reduced.
 */
export function MarkStage({ className, poster, posterClassName, onLive, ...props }: Omit<MarkProps, "active" | "onReady"> & { className?: string; poster: string; posterClassName?: string; onLive?: (live: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const near = useInView(ref, { margin: "60% 0px 60% 0px" });
  const inView = useInView(ref);
  const [ok, setOk] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce) return;
    // Wait for a quiet moment so the sculpture never delays the text.
    const start = () => setOk(canRender());
    const id = "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 900 }) : setTimeout(start, 250);
    return () => ("cancelIdleCallback" in window ? window.cancelIdleCallback(id as number) : clearTimeout(id));
  }, [reduce]);
  useEffect(() => {
    if (near && ok) setMounted(true);
  }, [near, ok]);
  useEffect(() => onLive?.(ready), [ready, onLive]);
  useEffect(() => {
    const el = ref.current;
    const lost = () => {
      setReady(false);
      setMounted(false);
      setOk(false);
    };
    // The event doesn't bubble, so it is caught on the way down.
    el?.addEventListener("webglcontextlost", lost, true);
    return () => el?.removeEventListener("webglcontextlost", lost, true);
  }, []);

  return (
    <div ref={ref} className={className} data-mark={ready ? "live" : "still"}>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative still, sized by CSS */}
      <img src={poster} srcSet={`${poster.replace(".webp", "-sm.webp")} 640w, ${poster} 1100w`} sizes="(orientation: portrait) 80vw, 50vw" fetchPriority={props.mode === "hero" ? "high" : "auto"} loading={props.mode === "hero" || props.mode === "pick" ? "eager" : "lazy"} alt="" className={cn("pointer-events-none absolute object-contain transition-opacity duration-500", posterClassName ?? "inset-0 h-full w-full", ready && "opacity-0")} />
      {mounted && (
        <Guard onFail={() => setReady(false)}>
          <div className={cn("absolute inset-0 transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")}>
            <MarkCanvas {...props} active={inView || !ready} onReady={() => setReady(true)} />
          </div>
        </Guard>
      )}
    </div>
  );
}
