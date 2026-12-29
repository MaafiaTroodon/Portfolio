"use client";

import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform, type MotionValue, type UseScrollOptions } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import Image from "next/image";
import { useRef, type ComponentProps, type PointerEvent, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll progress computed in JavaScript. Framer Motion 12 otherwise hands linked styles to the
 * browser's scroll timeline, which drops them outside a partial range.
 */
export function useProgress(target: RefObject<HTMLElement | null>, offset: UseScrollOptions["offset"]) {
  const { scrollYProgress } = useScroll({ target, offset });
  return useTransform(() => scrollYProgress.get());
}

/** The same progress with a little weight, so a mouse wheel’s steps become one glide. */
export function useGlide(target: RefObject<HTMLElement | null>, offset: UseScrollOptions["offset"]) {
  return useSpring(useProgress(target, offset), { stiffness: 170, damping: 30, mass: 0.35, restDelta: 0.0005 });
}

/** Lines of display type that rise out of a mask, one after another. */
export function Lines({ lines, as: Tag = "h2", className, delay = 0, id }: { lines: ReactNode[]; as?: "h1" | "h2" | "h3" | "h4" | "p"; className?: string; delay?: number; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mx-[0.06em] -mb-[0.16em] block overflow-hidden px-[0.06em] pb-[0.16em]">
          <motion.span data-rv className="block" initial={{ y: "112%" }} animate={seen ? { y: 0 } : undefined} transition={{ duration: 1.05, ease: EASE, delay: delay + i * 0.09 }}>
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Rise({ children, className, delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div data-rv className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/** Text that inks in word by word as it crosses the screen. */
export function InkIn({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const scrollYProgress = useProgress(ref, ["start 0.92", "end 0.62"]);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <InkWord key={i} p={scrollYProgress} a={i / words.length} b={(i + 1.6) / words.length}>
            {w}
          </InkWord>
        ))}
      </span>
    </p>
  );
}
function InkWord({ p, a, b, children }: { p: MotionValue<number>; a: number; b: number; children: string }) {
  const reduce = useReduced();
  const opacity = useTransform(p, [a, Math.min(b, 1)], [0.46, 1]);
  return (
    <>
      <motion.span data-rv style={{ opacity: reduce ? 1 : opacity }}>
        {children}
      </motion.span>{" "}
    </>
  );
}

/** Photo revealed by four strokes, the same four that make the M. */
export function Photo({ className, imgClassName, parallax = true, ...img }: ComponentProps<typeof Image> & { imgClassName?: string; parallax?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const scrollYProgress = useProgress(ref, ["start end", "end start"]);
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const still = reduce || !parallax;
  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-fog/40", className)}>
      <motion.div className={cn("absolute inset-0", !still && "-inset-y-[6%]")} style={{ y: still ? 0 : y }}>
        <Image {...img} alt={img.alt} fill className={cn("object-cover", imgClassName)} />
      </motion.div>
      {!reduce && (
        <div aria-hidden="true" data-rv-cover className="pointer-events-none absolute inset-0 grid grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <motion.span key={i} className="-mr-px bg-ink" style={{ originY: i % 2 ? 1 : 0 }} initial={{ scaleY: 1 }} animate={seen ? { scaleY: 0 } : undefined} transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1], delay: i * 0.07 }} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Pulls its child gently toward a mouse pointer. Does nothing on touch. */
export function Magnetic({ children, className, pull = 0.28 }: { children: ReactNode; className?: string; pull?: number }) {
  const reduce = useReduced();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * pull);
    y.set((e.clientY - r.top - r.height / 2) * pull);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <span className={cn("inline-block", className)} onPointerMove={move} onPointerLeave={reset}>
      <motion.span className="inline-block" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
