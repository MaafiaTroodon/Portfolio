"use client";

import { motion, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { LeaveFlow } from "@/components/case/LeaveFlow";
import { InkIn, Lines, Magnetic, Rise, useProgress } from "@/components/motion/kit";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";

// [file, width / height]. The home screen in the middle is the one you land on.
const wall: [string, number][][] = [
  [["submission-email", 1.4], ["rollover", 0.9], ["team-01", 1]],
  [["my-employees", 0.565], ["approved-email", 1.19]],
  [["calendar", 2.4], ["home-page", 0.577], ["sharepoint-list", 2.33]],
  [["cancelled-email", 1.32], ["main-flow", 0.774], ["rollover", 0.9]],
  [["construction", 0.9], ["sharepoint-list", 2.33], ["team-02", 0.9]],
];

const built = [
  ["Power Apps", "The app people open"],
  ["Power Automate", "Six flows that do the work"],
  ["SharePoint", "Requests, dates and balances"],
  ["Outlook", "Shared calendar and email"],
  ["Teams", "Messages to the right people"],
  ["Power BI", "Separate financial reporting"],
];

export function PortucanaScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const p = useProgress(ref, ["start end", "end end"]);
  const rotateX = useTransform(p, [0.1, 0.8], [52, 0]);
  const rotateZ = useTransform(p, [0.1, 0.8], [28, 0]);
  const scale = useTransform(p, [0.1, 0.86], [0.9, 1.2]);
  const y = useTransform(p, [0.1, 0.8], ["12%", "0%"]);
  const a = useTransform(p, [0, 0.8], ["-18%", "0%"]);
  const b = useTransform(p, [0, 0.8], ["18%", "0%"]);
  const others = useTransform(p, [0.6, 0.82], [1, 0.08]);
  const title = useTransform(p, [0.56, 0.7], [1, 0]);
  const side = useTransform(p, [0.8, 0.92], [0, 1]);

  return (
    <article aria-labelledby="portucana-title">
      <div data-tone="ink" className="bg-[#29333D] text-chalk">
        <div ref={ref} className="relative h-[270svh] motion-reduce:h-auto">
          <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden [perspective:1500px]">
            <motion.div aria-hidden="true" className="grid shrink-0 grid-cols-[repeat(5,min(38svh,62vw))] items-center gap-[2.4svh] will-change-transform" style={reduce ? { scale: 0.9 } : { rotateX, rotateZ, scale, y }}>
              {wall.map((col, c) => (
                <motion.div key={c} className="grid gap-[2.4svh]" style={reduce ? undefined : { y: c % 2 ? a : b }}>
                  {col.map(([n, ratio]) => {
                    const hero = n === "home-page";
                    return (
                      <motion.div key={n} className="relative overflow-hidden bg-coal shadow-[0_30px_60px_-30px_rgba(12,14,13,.7)]" style={{ aspectRatio: ratio, ...(reduce || hero ? {} : { opacity: others }) }}>
                        <Image src={`/photos/optimized/portucana-${n}.webp`} alt="" fill sizes={hero ? "56vh" : "40vh"} className="object-cover object-top" />
                      </motion.div>
                    );
                  })}
                </motion.div>
              ))}
            </motion.div>

            <motion.div style={{ opacity: reduce ? 1 : title }} className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#29333D] via-[#29333D]/75 to-transparent pb-[6svh] pt-40">
              <div className="wrap">
                <Lines as="h3" id="portucana-title" lines={["Time off,", "handled"]} className="display d-xl" />
              </div>
            </motion.div>

            {!reduce && (
              <motion.div aria-hidden="true" style={{ opacity: side }} className="wrap pointer-events-none absolute inset-0 hidden grid-cols-[1fr_62svh_1fr] items-center lg:grid">
                <p className="display d-md max-w-[11ch]">Built in Microsoft 365</p>
                <span />
                <Services className="justify-self-end" />
              </motion.div>
            )}
          </div>
        </div>

        <div className="wrap grid gap-x-16 gap-y-10 pb-24 pt-14 lg:grid-cols-[1.5fr_1fr] lg:pb-36 lg:pt-6">
          <InkIn className="d-md display max-w-[22ch]" text="A construction company’s leave portal. I spotted the problem, proposed it and built it." />
          <Rise className="flex flex-col gap-7">
            <p className="body text-fog">
              Vacation requests at Portucana Construction Services lived in conversations and separate messages. Now one request moves from a phone, to a manager, to a balance and a shared calendar, all inside the Microsoft 365 the company already used.
            </p>
            <Services className={cn(!reduce && "lg:sr-only")} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Magnetic>
                <Link href="/experience/portucana" className="btn-optic">
                  Read the case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Magnetic>
              <p className="label text-fog">Co-op, May to August 2026</p>
            </div>
          </Rise>
        </div>
      </div>

      <div data-tone="paper" className="wrap pb-20 pt-24 lg:pb-28 lg:pt-36">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Lines as="h4" lines={["Try it yourself"]} className="display d-lg" />
          <Rise>
            <p className="lead max-w-[32rem]">Play both sides. Pick days as the employee, decide as the manager, and watch each Microsoft 365 service do its part.</p>
          </Rise>
        </div>
        <Rise className="mt-10 lg:mt-14">
          <LeaveFlow />
        </Rise>
      </div>
    </article>
  );
}

function Services({ className }: { className?: string }) {
  return (
    <ul className={cn("w-full max-w-[22rem]", className)}>
      {built.map(([k, v]) => (
        <li key={k} className="border-t border-chalk/25 py-2.5 last:border-b">
          <span className="block font-semibold">{k}</span>
          <span className="label block text-fog">{v}</span>
        </li>
      ))}
    </ul>
  );
}
