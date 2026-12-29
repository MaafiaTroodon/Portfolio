"use client";

import { motion, useTransform } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { useRef } from "react";
import { Lines, Photo, Rise, useProgress } from "@/components/motion/kit";

/** Tennis. The ball explains the site's one colour. */
export function Court() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const p = useProgress(ref, ["start end", "end start"]);
  const x = useTransform(p, [0.05, 0.42, 0.95], ["-14vw", "46vw", "112vw"]);
  // Two arcs and a bounce.
  const y = useTransform(p, [0.05, 0.15, 0.25, 0.34, 0.42, 0.55, 0.68, 0.8, 0.95], ["20svh", "2svh", "8svh", "34svh", "62svh", "30svh", "22svh", "40svh", "84svh"]);
  const spin = useTransform(p, [0, 1], [0, 720]);
  return (
    <section ref={ref} id="beyond-screen" data-tone="paper" aria-labelledby="court-title" className="relative overflow-hidden bg-paper">
      {!reduce && (
        <motion.svg aria-hidden="true" viewBox="0 0 64 64" className="pointer-events-none absolute left-0 top-0 h-12 w-12 lg:h-20 lg:w-20" style={{ x, y, rotate: spin }}>
          <circle cx="32" cy="32" r="31" fill="#D6F53A" />
          <path d="M8 13c12 9 12 29 0 38M56 13c-12 9-12 29 0 38" fill="none" stroke="#F6F7F3" strokeWidth="3.2" />
        </motion.svg>
      )}
      <div className="wrap relative grid gap-x-8 gap-y-14 py-28 lg:grid-cols-12 lg:py-44">
        <div className="lg:col-span-7">
          <Lines id="court-title" lines={["Off the clock,", "on the court"]} className="display d-lg" />
          <Rise className="body mt-8 max-w-[34rem]">
            <p>I’ve played tennis since I was a kid, and I still compete here in Halifax. These days I also work at a tennis centre, so even when I’m not playing I’m never far from a court.</p>
            <p className="mt-3 text-steel">It’s also where the yellow comes from.</p>
          </Rise>
        </div>
        <Photo src="/photos/optimized/court-six.webp" alt="Malhar walking along the net on court six during a match, racket in hand." sizes="(max-width: 1024px) 80vw, 38vw" className="aspect-[4/5] w-[84%] justify-self-end lg:col-span-5 lg:row-span-2 lg:w-full" imgClassName="object-[50%_62%]" />
        <Photo src="/photos/optimized/court-changeover.webp" alt="Malhar at the changeover with his opponent, rackets and bags beside the net." sizes="(max-width: 1024px) 92vw, 36vw" className="aspect-[4/3] lg:col-span-4 lg:self-end" imgClassName="object-[50%_44%]" />
        <Photo src="/photos/optimized/court-bubble.webp" alt="Malhar and another player with their rackets inside an indoor tennis bubble." sizes="(max-width: 1024px) 60vw, 24vw" className="aspect-[4/5] w-[62%] lg:col-span-3 lg:w-full lg:self-end" imgClassName="object-[50%_60%]" />
      </div>
    </section>
  );
}
