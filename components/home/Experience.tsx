"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { EASE, Lines, Rise } from "@/components/motion/kit";
import { Zoom } from "@/components/site/Zoom";
import { earlierRoles, roles, type Role } from "@/lib/content";
import { cn } from "@/lib/utils";

// The shared time axis runs from May 2025 to the end of 2026.
const FROM = 28;
const TO = 48;
const pct = (m: number) => ((m - FROM) / (TO - FROM)) * 100;
const ticks = [
  { m: 28, label: "May 2025" },
  { m: 36, label: "Jan 2026" },
  { m: 42, label: "Jul 2026" },
];

export function Experience() {
  const [open, setOpen] = useState<string | null>("portucana");
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return (
    <section id="work-experience" data-tone="chalk" className="bg-chalk" aria-labelledby="exp-title">
      <div className="wrap py-28 lg:py-44">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Lines id="exp-title" lines={["Experience"]} className="display d-lg" />
          <Rise>
            <p className="lead max-w-[32rem]">Support desks, AI labs, a construction company and a tennis bubble, much of it at the same time as a degree.</p>
          </Rise>
        </div>

        <div ref={ref} className="mt-14 lg:mt-20">
          <div aria-hidden="true" className="relative hidden h-7 lg:ml-[62%] lg:block">
            {ticks.map((t) => (
              <span key={t.m} className="label absolute text-steel" style={{ left: `${pct(t.m)}%` }}>
                {t.label}
              </span>
            ))}
          </div>
          <ul className="border-t border-ink/25">
            {roles.map((r, i) => (
              <Row key={r.id} r={r} i={i} seen={seen} on={open === r.id} toggle={() => setOpen(open === r.id ? null : r.id)} />
            ))}
          </ul>
        </div>

        <details className="group mt-12">
          <summary className="flex min-h-12 items-center justify-between gap-6 font-semibold">
            Earlier customer-facing work, 2023 to 2025
            <Plus aria-hidden="true" className="h-5 w-5 transition-transform duration-500 group-open:rotate-45" />
          </summary>
          <ul className="grid gap-x-10 gap-y-5 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {earlierRoles.map((e) => (
              <li key={e.org}>
                <p className="font-semibold">{e.org}</p>
                <p className="label text-steel">{e.role}</p>
                <p className="label text-steel">{e.dates}</p>
              </li>
            ))}
          </ul>
          <p className="body mt-6 max-w-[46rem] text-steel">Food service and hospitality taught me to work quickly, talk to very different people and stay dependable when it gets busy.</p>
        </details>
      </div>
    </section>
  );
}

function Row({ r, i, on, toggle, seen }: { r: Role; i: number; on: boolean; toggle: () => void; seen: boolean }) {
  const now = r.to === null;
  return (
    <li className="border-b border-ink/25" data-testid="role">
      <h3>
        <button type="button" onClick={toggle} aria-expanded={on} aria-controls={`r-${r.id}`} className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 py-5 text-left lg:grid-cols-[62%_1fr]">
          <span className="block lg:pr-8">
            <span className="d-sm display block transition-transform duration-500 ease-out group-hover:translate-x-2">{r.role}</span>
            <span className="label mt-1.5 block text-steel">
              {r.org}. {r.kind}, {r.place}
              <span className="block text-ink lg:hidden">{r.dates}</span>
            </span>
          </span>
          <Plus aria-hidden="true" className={cn("h-6 w-6 transition-transform duration-500 ease-out lg:hidden", on && "rotate-45")} />
          <span className="relative hidden h-14 lg:block">
            <motion.span
              className={cn("absolute top-1 h-5 transition-colors duration-500", on ? "bg-optic" : "bg-ink/80 group-hover:bg-ink")}
              style={{ left: `${pct(r.from)}%`, width: `${pct(r.to ?? TO) - pct(r.from)}%`, originX: 0 }}
              initial={{ scaleX: 0 }}
              animate={seen ? { scaleX: 1 } : undefined}
              transition={{ duration: 1.1, ease: EASE, delay: 0.1 + i * 0.07 }}
            />
            <span className="label absolute bottom-0 whitespace-nowrap text-steel" style={r.from > 38 ? { right: 0 } : { left: `${pct(r.from)}%` }}>
              {r.dates}
              {now && <span className="ml-2 inline-block h-2 w-2 bg-optic outline outline-1 outline-ink" />}
            </span>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {on && (
          <motion.div id={`r-${r.id}`} initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.6, ease: EASE }} className="overflow-hidden">
            <div className="grid gap-8 pb-9 pt-1 lg:grid-cols-[62%_1fr]">
              <div className="lg:pr-8">
                <p className="lead max-w-[36rem]">{r.line}</p>
                <ul className="body mt-5 grid max-w-[44rem] gap-2.5 text-steel">
                  {r.points.map((p) => (
                    <li key={p} className="grid grid-cols-[1.1rem_1fr]">
                      <span aria-hidden="true" className="mt-[0.62em] h-[0.4rem] w-[0.4rem] bg-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-start gap-5">
                {r.logo && <Image src={r.logo} alt={`${r.org} logo`} width={132} height={56} className="h-14 w-auto max-w-[9rem] object-contain" />}
                <p className="label max-w-[26rem]">{r.tools.join(", ")}</p>
                {r.id === "portucana" && (
                  <>
                    <blockquote className="body max-w-[26rem] border-t border-ink/25 pt-4">
                      “…creating an HR Portal in SharePoint to streamline the onboarding &amp; vacation tracking process.”
                      <span className="label mt-1 block text-steel">From the certificate the office gave me</span>
                    </blockquote>
                    <div className="flex flex-wrap gap-x-6">
                      <Link href={r.href!} className="link">
                        Case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                      <Zoom src="/photos/optimized/certificate-awesomeness.webp" alt="Certificate of Awesomeness awarded to Malhar Mahajan by Portucana Construction Services." title="Certificate of Awesomeness" className="link">
                        Certificate of Awesomeness
                      </Zoom>
                      <Zoom src="/photos/Portucana/Appriciation%20certificate.pdf" alt="" pdf title="Certificate of Appreciation" className="link">
                        Certificate of Appreciation
                      </Zoom>
                    </div>
                  </>
                )}
                {r.id === "myworship" && (
                  <div className="flex flex-wrap gap-x-6">
                    <Zoom src="/photos/optimized/worship-certificate.webp" alt="Letter of appreciation from Empovation, the team behind MyWorship, recognising Malhar’s backend support." title="MyWorship letter of appreciation" className="link">
                      Appreciation letter
                    </Zoom>
                    <Zoom src="/photos/optimized/worship-dashboard.webp" alt="MyWorship administrator dashboard with engagement analytics and quick actions." title="MyWorship admin dashboard" className="link">
                      Dashboard
                    </Zoom>
                    <Zoom src="/photos/optimized/worship-mobile.webp" alt="MyWorship on a phone, with notifications, member activity and upcoming events." title="MyWorship on mobile" className="link">
                      Mobile
                    </Zoom>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
