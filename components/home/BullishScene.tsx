"use client";

import { motion, useTransform } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { InkIn, Lines, Magnetic, Rise, useProgress } from "@/components/motion/kit";

const S = (n: string) => `/photos/optimized/bullishai-${n}.webp`;
// Three columns of screens. The middle one of the middle column is the one you land on.
const wall = [
  [S("heatmap"), S("portfolio"), S("recommended")],
  [S("analysis"), S("ai-powered"), S("holdings")],
  [S("best-value"), S("usa-canada"), S("stable-growth")],
];

export function BullishScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const p = useProgress(ref, ["start end", "end end"]);
  const rotateX = useTransform(p, [0.1, 0.82], [54, 0]);
  const rotateZ = useTransform(p, [0.1, 0.82], [-30, 0]);
  const scale = useTransform(p, [0.1, 0.9], [0.82, 1.55]);
  const y = useTransform(p, [0.1, 0.82], ["14%", "0%"]);
  const a = useTransform(p, [0, 0.82], ["-16%", "0%"]);
  const b = useTransform(p, [0, 0.82], ["16%", "0%"]);
  const others = useTransform(p, [0.62, 0.86], [1, 0.12]);
  const title = useTransform(p, [0.56, 0.72], [1, 0]);

  return (
    <article aria-labelledby="bullishai-title">
      <div ref={ref} className="relative h-[250svh] motion-reduce:h-auto">
        <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden [perspective:1500px]">
          <motion.div aria-hidden="true" className="grid w-[170vw] shrink-0 grid-cols-3 gap-[1.6vw] will-change-transform md:w-[138vw]" style={reduce ? { scale: 0.9 } : { rotateX, rotateZ, scale, y }}>
            {wall.map((col, c) => (
              <motion.div key={c} className="grid gap-[1.6vw]" style={reduce ? undefined : { y: c === 1 ? b : a }}>
                {col.map((src, r) => (
                  <motion.div key={src} className="relative aspect-[1800/1034] overflow-hidden bg-coal" style={reduce || (c === 1 && r === 1) ? undefined : { opacity: others }}>
                    <Image src={src} alt="" fill sizes={c === 1 && r === 1 ? "90vw" : "46vw"} className="object-cover" />
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </motion.div>
          <motion.div style={{ opacity: reduce ? 1 : title }} className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/75 to-transparent pb-[6svh] pt-40">
            <div className="wrap">
              <Lines as="h3" id="bullishai-title" lines={["BullishAI"]} className="display d-xl" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="wrap grid gap-x-16 gap-y-10 pb-28 pt-4 lg:grid-cols-[1.5fr_1fr] lg:pb-40">
        <InkIn className="d-md display max-w-[22ch]" text="A market research platform I designed, built and shipped alone." />
        <Rise className="flex flex-col gap-7">
          <p className="body text-fog">
            BullishAI brings live U.S. and Canadian market data, portfolio tracking, alerts and AI-assisted research into one place. It’s a learning platform with simulated trading, built to understand how systems like this really work.
          </p>
          <dl className="grid grid-cols-2 gap-6 border-t border-chalk/20 pt-6">
            <div>
              <dt className="label text-fog">Commits, all mine</dt>
              <dd className="d-md display">606</dd>
            </div>
            <div>
              <dt className="label text-fog">API routes</dt>
              <dd className="d-md display">83</dd>
            </div>
          </dl>
          <p className="label text-fog">Next.js, TypeScript, PostgreSQL, Prisma, Groq, Inngest, Better Auth</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Magnetic>
              <Link href="/projects/bullishai" className="btn-optic">
                Read the case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Magnetic>
            <a className="link" href="https://bullishai.netlify.app/" target="_blank" rel="noopener">
              Open it <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a className="link" href="https://github.com/MaafiaTroodon/BullishAI" target="_blank" rel="noopener">
              Code <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </Rise>
      </div>
    </article>
  );
}
