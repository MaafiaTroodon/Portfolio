"use client";

import { motion, useMotionValueEvent, useTransform } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import Link from "next/link";
import { useRef } from "react";
import { MarkStage } from "@/components/mark/MarkStage";
import { EASE, Magnetic, useProgress } from "@/components/motion/kit";
import { resumes } from "@/lib/content";

/**
 * One continuous move: the monogram turns to face you, the name parts,
 * and the camera flies through the notch of the M into the work.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const p = useProgress(ref, ["start start", "end end"]);
  const bg = useTransform(p, [0.34, 0.6], ["#E6E7E2", "#0C0E0D"]);
  const left = useTransform(p, [0.05, 0.75], ["0vw", "-105vw"]);
  const right = useTransform(p, [0.05, 0.75], ["0vw", "105vw"]);
  const copy = useTransform(p, [0, 0.28], [1, 0]);
  const copyY = useTransform(p, [0, 0.28], [0, -70]);
  useMotionValueEvent(p, "change", (v) => {
    if (ref.current) ref.current.dataset.tone = !reduce && v > 0.47 ? "ink" : "paper";
  });

  const intro = (delay: number) => ({ "data-rv": true, initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: EASE, delay } });

  return (
    <section ref={ref} id="home" data-tone="paper" className="relative h-[230svh] motion-reduce:h-auto">
      <motion.div style={{ backgroundColor: reduce ? undefined : bg }} className="sticky top-0 h-[100svh] min-h-[36rem] overflow-hidden">
        <MarkStage mode="hero" progress={p} poster="/brand/m2-hero.webp" posterClassName="left-[50%] top-[8%] h-[36%] w-[80%] -translate-x-1/2 landscape:left-auto landscape:right-[7.2%] landscape:top-[13.6%] landscape:h-[61.5%] landscape:w-[49.9%] landscape:translate-x-0" className="absolute inset-0" />

        <motion.div style={reduce ? undefined : { opacity: copy, y: copyY }} className="wrap pointer-events-none absolute inset-x-0 top-[47svh] landscape:top-[19svh]">
          <motion.p {...intro(0.25)} className="d-sm display max-w-[15ch] landscape:max-w-[13ch]">
            I build software that makes work simpler.
          </motion.p>
          <motion.p {...intro(0.35)} className="body mt-4 max-w-[24rem] text-steel">
            Software Engineer, AI and Business Automation. Currently building M², an independent technology studio.
          </motion.p>
          <motion.div {...intro(0.45)} className="pointer-events-auto mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <Magnetic>
              <Link href="/#projects" className="btn-ink">
                Explore my work
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/?topic=m2#contact" className="btn-line">
                Start a project
              </Link>
            </Magnetic>
            <a href={resumes[2].file} target="_blank" rel="noopener" className="link px-1 md:ml-2">
              Resume
            </a>
          </motion.div>
        </motion.div>

        <h1 className="display d-xl absolute inset-x-0 bottom-[2.2svh] flex flex-wrap justify-between px-[var(--gut)] md:bottom-[3svh] md:flex-nowrap" aria-label="Malhar Mahajan">
          {["Malhar", "Mahajan"].map((w, i) => (
            <motion.span key={w} aria-hidden="true" className="block overflow-hidden pb-[0.08em]" style={{ x: reduce ? 0 : i ? right : left }}>
              <motion.span data-rv className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.05 + i * 0.09 }}>
                {w}
              </motion.span>
            </motion.span>
          ))}
        </h1>
      </motion.div>
    </section>
  );
}
