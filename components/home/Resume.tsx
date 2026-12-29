"use client";

import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { EASE, Lines, Rise } from "@/components/motion/kit";
import { resumes } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Three resumes as sheets of paper. Choose one and it comes to the front, readable without leaving the page. */
export function Resume() {
  const [at, setAt] = useState(0);
  const r = resumes[at];
  return (
    <section id="resume" data-tone="optic" aria-labelledby="resume-title" className="overflow-hidden bg-optic text-ink">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-20 gap-y-14 py-24 lg:grid-cols-[1fr_1.08fr] lg:py-36">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Lines id="resume-title" lines={["Resume"]} className="display d-xl" />
          <Rise>
            <p className="lead mt-7 max-w-[30rem]">I’m looking for work in software, data and automation. Pick the version that fits your role.</p>
            <div role="group" aria-label="Choose a resume" className="mt-9 border-t border-ink/30">
              {resumes.map((x, i) => (
                <button key={x.id} type="button" aria-pressed={at === i} onClick={() => setAt(i)} className="group relative block w-full border-b border-ink/30 text-left">
                  {at === i && <motion.span layoutId="cv" aria-hidden="true" className="absolute inset-0 bg-ink" transition={{ duration: 0.45, ease: EASE }} />}
                  <span className={cn("relative block py-4 transition-[padding,color] duration-500 ease-out", at === i ? "px-5 text-chalk" : "group-hover:px-3")}>
                    <span className="display d-sm block">{x.label}</span>
                    <span className="label mt-1 block">{x.focus}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              <a href={r.file} download className="btn min-h-14 bg-ink px-7 text-chalk hover:bg-chalk hover:text-ink">
                Download PDF <ArrowDownToLine aria-hidden="true" className="h-5 w-5" />
              </a>
              <a href={r.file} target="_blank" rel="noopener" className="btn min-h-14 border border-ink px-7 hover:bg-chalk">
                Open in a new tab <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </Rise>
        </div>

        <div className="relative pr-6 pt-10 sm:pr-12 lg:pt-4">
          <div className="relative aspect-[1240/1605]">
            {resumes.map((x, i) => {
              const d = (i - at + resumes.length) % resumes.length;
              return (
                <motion.div
                  key={x.id}
                  aria-hidden={d !== 0}
                  className="absolute inset-0 origin-bottom-left bg-white shadow-[0_30px_70px_-30px_rgba(12,14,13,.6)]"
                  initial={false}
                  animate={{ rotate: d * 3.2, x: `${d * 3.4}%`, y: `${d * -1.6}%`, scale: 1 - d * 0.015 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  style={{ zIndex: resumes.length - d }}
                >
                  <div className="no-bar absolute inset-0 overflow-y-auto" tabIndex={d === 0 && x.pages.length > 1 ? 0 : -1} role={d === 0 ? "region" : undefined} aria-label={d === 0 ? `${x.label} resume preview` : undefined}>
                    {x.pages.map((src, n) => (
                      <Image key={src} src={src} alt={d === 0 ? `${x.label} resume, page ${n + 1}. The PDF has selectable text.` : ""} width={1240} height={1605} sizes="(max-width: 1024px) 90vw, 46vw" className="h-auto w-full" />
                    ))}
                  </div>
                  {x.pages.length > 1 && d === 0 && <span className="label absolute bottom-3 right-3 bg-ink px-2.5 py-1 text-chalk">Scroll for page 2</span>}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
