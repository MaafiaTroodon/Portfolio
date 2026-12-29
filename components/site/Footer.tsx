"use client";

import { motion, useTransform } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useProgress } from "@/components/motion/kit";
import { useRef } from "react";
import { nav, resumes, site } from "@/lib/content";
import { STROKES, TWO, VIEWBOX, toPoints } from "@/lib/mark";

/** The monogram assembles stroke by stroke as the page runs out. */
export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const scrollYProgress = useProgress(ref, ["start end", "end 0.86"]);
  const a = useTransform(scrollYProgress, [0.15, 0.8], [70, 0]);
  const b = useTransform(scrollYProgress, [0.25, 0.9], [110, 0]);
  const c = useTransform(scrollYProgress, [0.3, 0.95], [140, 0]);
  const d = useTransform(scrollYProgress, [0.35, 1], [170, 0]);
  const e = useTransform(scrollYProgress, [0.75, 1], [-60, 0]);
  const ys = [a, b, c, d];

  return (
    <footer data-tone="ink" className="relative overflow-hidden bg-ink text-chalk">
      <div className="wrap grid gap-x-20 gap-y-16 pb-14 pt-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:pt-32">
        <div ref={ref}>
        <svg viewBox={VIEWBOX} className="block w-full overflow-hidden" role="img" aria-label="M²">
          {STROKES.map((s, i) => (
            <motion.polygon key={s.id} points={toPoints(s.pts)} fill="#F6F7F3" style={{ y: reduce ? 0 : ys[i] }} />
          ))}
          <motion.polygon points={toPoints(TWO)} fill="#D6F53A" style={{ y: reduce ? 0 : e }} />
        </svg>
        </div>
        <div className="flex flex-col gap-12 lg:gap-16">
          <p className="d-sm display max-w-[20ch]">M² is the independent technology studio of Malhar Mahajan, in Halifax.</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-chalk/20 pt-6 sm:grid-cols-3">
            <FooterList title="Site" items={nav.map((n) => [n.label, n.href])} />
            <FooterList title="Resumes" items={resumes.map((r) => [r.label, r.file])} blank />
            <FooterList title="Elsewhere" items={[["Email", `mailto:${site.email}`], ["GitHub", site.github], ["LinkedIn", site.linkedin]]} />
          </div>
        </div>
      </div>
      <div className="wrap label flex flex-wrap justify-between gap-x-8 gap-y-2 py-7 text-fog">
        <p>© {new Date().getFullYear()} Malhar Datta Mahajan</p>
        <p>Designed and built in Halifax, Nova Scotia</p>
      </div>
    </footer>
  );
}

function FooterList({ title, items, blank }: { title: string; items: string[][]; blank?: boolean }) {
  return (
    <div>
      <p className="label mb-2 text-fog">{title}</p>
      <ul>
        {items.map(([label, href]) => {
          const out = href.startsWith("http");
          return (
            <li key={label}>
              <Link href={href} target={out || blank ? "_blank" : undefined} rel={out || blank ? "noopener" : undefined} prefetch={false} className="inline-flex min-h-11 items-center gap-1 font-semibold transition-colors hover:text-optic">
                {label}
                {out && <ArrowUpRight aria-hidden="true" className="h-4 w-4" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
