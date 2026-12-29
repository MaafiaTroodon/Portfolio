"use client";

import { motion, useMotionValueEvent } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { MarkStage } from "@/components/mark/MarkStage";
import { EASE, Magnetic, useProgress } from "@/components/motion/kit";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

/** The M comes apart into the four things the studio does, then goes back together. */
export function Studio() {
  return useReduced() ? <StudioStill /> : <StudioLive />;
}

function StudioLive() {
  const ref = useRef<HTMLElement>(null);
  const p = useProgress(ref, ["start start", "end end"]);
  const [at, setAt] = useState(0); // 0 intro, 1 to 4 services, 5 close
  useMotionValueEvent(p, "change", (v) => setAt(Math.min(5, Math.max(0, Math.floor(v * 6)))));

  const panel = (on: boolean) => ({
    initial: false as const,
    animate: { opacity: on ? 1 : 0, y: on ? 0 : 26 },
    transition: { duration: on ? 0.7 : 0.25, ease: EASE, delay: on ? 0.12 : 0 },
    className: cn("absolute inset-0 flex flex-col items-start justify-end lg:justify-center", !on && "pointer-events-none"),
  });

  return (
    <section ref={ref} id="m2" data-tone="ink" aria-labelledby="m2-title" className="relative h-[620svh] bg-ink text-chalk">
      <div className="sticky top-0 h-[100svh] min-h-[34rem] overflow-hidden">
        <MarkStage mode="services" progress={p} poster="/brand/m2-ink.webp" posterClassName="left-[10%] top-[12%] h-[34%] w-[80%] lg:left-auto lg:right-[2.1%] lg:top-[20.6%] lg:h-[60%] lg:w-[47.8%]" className="absolute inset-0" />
        <div className="wrap relative h-full">
          <div className="absolute inset-x-[var(--gut)] bottom-[13svh] top-[4.5rem] lg:right-auto lg:bottom-[4.5rem] lg:w-[43%]">
            <motion.div {...panel(at === 0)}>
              <h2 id="m2-title" className="display text-[clamp(2.5rem,5vw,5.4rem)] !leading-[0.96]">
                M² is technology that moves businesses forward.
              </h2>
              <p className="body mt-6 max-w-[34rem] text-fog">I’m building M² to help businesses create better digital experiences, simplify repetitive processes and make smarter use of technology.</p>
            </motion.div>
            {services.map((s, i) => (
              <motion.div key={s.n} {...panel(at === i + 1)}>
                <p className="display text-optic d-sm">{s.n}</p>
                <h3 className="display mt-2 text-[clamp(2.1rem,3.3vw,3.6rem)] !leading-none">{s.title}</h3>
                <p className="lead mt-4 max-w-[30rem]">{s.line}</p>
                <ul className="body mt-5 hidden text-fog sm:block">
                  {s.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="label mt-4 text-fog sm:hidden">{s.items.join(", ")}</p>
              </motion.div>
            ))}
            <motion.div {...panel(at === 5)}>
              <h3 className="display d-lg">Better squared.</h3>
              <p className="body mt-5 max-w-[32rem] text-fog">Four strokes, one mark. The useful work happens where they meet. M² is early, and I’m building it one honest project at a time.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Magnetic>
                  <Link href="/m2" className="btn-optic" tabIndex={at === 5 ? 0 : -1}>
                    Visit the studio <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </Magnetic>
                <Link href="/?topic=m2#contact" className="link" tabIndex={at === 5 ? 0 : -1}>
                  Let’s build something together
                </Link>
              </div>
            </motion.div>
          </div>
          <div aria-hidden="true" className="absolute bottom-[5svh] left-[var(--gut)] flex h-8 items-end gap-1">
            {services.map((s, i) => (
              <span key={s.n} className={cn("w-2.5 transition-[height,background-color] duration-500 ease-out", at === i + 1 ? "h-8 bg-optic" : at === 5 ? "h-6 bg-chalk" : "h-3 bg-chalk/30")} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StudioStill() {
  return (
    <section id="m2" data-tone="ink" aria-labelledby="m2-title" className="bg-ink text-chalk">
      <div className="wrap py-28">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative still */}
        <img src="/brand/m2-ink.webp" alt="" className="mb-12 w-full max-w-2xl" />
        <h2 id="m2-title" className="display d-lg">
          M² is technology that moves businesses forward.
        </h2>
        <ul className="mt-14 grid gap-10 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.n}>
              <p className="display d-sm text-optic">{s.n}</p>
              <h3 className="display d-md mt-1">{s.title}</h3>
              <p className="lead mt-3">{s.line}</p>
              <p className="body mt-3 text-fog">{s.items.join(", ")}</p>
            </li>
          ))}
        </ul>
        <Link href="/m2" className="btn-optic mt-12">
          Visit the studio
        </Link>
      </div>
    </section>
  );
}
