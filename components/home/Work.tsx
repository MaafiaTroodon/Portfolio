"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { LeaveFlow } from "@/components/case/LeaveFlow";
import { EASE, InkIn, Lines, Magnetic, Photo, Rise, useProgress } from "@/components/motion/kit";
import { moreProjects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { BullishScene } from "./BullishScene";

export function Work() {
  return (
    <section id="projects" aria-labelledby="work-title">
      {/* Rises through the last of the hero while the strokes pass on either side. */}
      <div className="wrap relative z-10 -mt-[72svh] flex h-[50svh] motion-reduce:mt-0 items-center text-chalk motion-reduce:text-ink">
        <Lines id="work-title" lines={["Selected work"]} className="display d-xl w-full text-center" />
      </div>
      <div data-tone="ink" className="bg-ink text-chalk">
        <BullishScene />
      </div>
      <PortucanaScene />
      <MoreWork />
    </section>
  );
}

function PortucanaScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const p = useProgress(ref, ["start end", "end start"]);
  const phone = useTransform(p, [0, 1], [90, -90]);
  const turn = useTransform(p, [0.1, 0.55], [-26, -8]);
  return (
    <article data-tone="paper" aria-labelledby="portucana-title" className="relative overflow-hidden">
      <div className="wrap pb-20 pt-28 lg:pb-28 lg:pt-44">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Lines as="h3" id="portucana-title" lines={["Time off,", "handled"]} className="display d-xl" />
          <Rise className="max-w-[34rem] pb-2">
            <p className="lead">
              At Portucana Construction Services, vacation requests lived in conversations and separate messages. I proposed a portal, then built it.
            </p>
          </Rise>
        </div>

        <div ref={ref} className="mt-14 grid items-center gap-10 lg:mt-20 lg:grid-cols-[1fr_1.55fr] lg:gap-16">
          <div className="relative flex justify-center [perspective:1200px]">
            <motion.div style={reduce ? undefined : { y: phone, rotateY: turn }} className="relative w-[64%] max-w-[21rem] lg:w-[82%]">
              <Image src="/photos/optimized/portucana-home-page.webp" alt="The portal’s employee home screen, showing illustrative vacation and sick-leave balances." width={953} height={1651} sizes="(max-width: 1024px) 64vw, 26vw" className="h-auto w-full shadow-[0_40px_80px_-30px_rgba(12,14,13,.55)]" />
            </motion.div>
          </div>
          <Rise>
            <p className="mb-4 font-semibold">Be the manager. Approve it, then try approving it again.</p>
            <LeaveFlow className="shadow-[0_40px_80px_-40px_rgba(12,14,13,.45)]" />
            <p className="label mt-3 text-steel">A model of the real logic, using made-up data.</p>
          </Rise>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-ink/25 pt-6 lg:mt-20">
          <p className="label max-w-[38rem] text-steel">Power Apps, Power Automate, SharePoint, Outlook, Power BI and QuickBooks Online. Systems &amp; Data Analyst Co-op, May to August 2026.</p>
          <Magnetic>
            <Link href="/experience/portucana" className="btn-ink">
              Read the case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </article>
  );
}

function MoreWork() {
  const [open, setOpen] = useState<string | null>(null);
  const [peek, setPeek] = useState<Project | null>(null);
  const reduce = useReduced();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });
  const track = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX);
    y.set(e.clientY);
  };
  const showPeek = peek && open !== peek.id && !reduce;

  return (
    <div data-tone="paper" className="wrap pb-28 pt-6 lg:pb-44" onPointerMove={track}>
      <InkIn className="d-md display max-w-[20ch]" text="And six more, from molecules to vampires." />
      <ul className="mt-12 border-t border-ink/25" onPointerLeave={() => setPeek(null)}>
        {moreProjects.map((pr) => {
          const on = open === pr.id;
          return (
            <li key={pr.id} className="border-b border-ink/25" onPointerEnter={(e) => e.pointerType === "mouse" && setPeek(pr)}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`p-${pr.id}`} onClick={() => setOpen(on ? null : pr.id)} className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 py-5 text-left lg:grid-cols-[1.3fr_1fr_auto] lg:py-7">
                  <span className="display d-md transition-transform duration-500 ease-out group-hover:translate-x-3">{pr.title}</span>
                  <span className="label col-start-1 mt-1 text-steel lg:col-start-2 lg:mt-0">{pr.kind}</span>
                  <Plus aria-hidden="true" className={cn("col-start-2 row-span-2 row-start-1 h-7 w-7 transition-transform duration-500 ease-out lg:col-start-3 lg:row-span-1", on && "rotate-45")} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div id={`p-${pr.id}`} initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.65, ease: EASE }} className="overflow-hidden">
                    <ProjectBody pr={pr} />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
      <AnimatePresence>
        {showPeek && (
          <motion.div key="peek" aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" style={{ x, y }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
            <motion.div className="relative -ml-10 -mt-[17rem] h-60 w-[26rem] overflow-hidden bg-ink" initial={{ clipPath: "inset(100% 0 0 0)", rotate: 3 }} animate={{ clipPath: "inset(0% 0 0 0)", rotate: -2 }} transition={{ duration: 0.55, ease: EASE }}>
              <AnimatePresence initial={false}>
                <motion.div key={peek.id} className="absolute inset-0" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-40%", opacity: 0.4 }} transition={{ duration: 0.55, ease: EASE }}>
                  <Image src={peek.image} alt="" fill sizes="420px" className={peek.portrait ? "bg-chalk object-contain" : "object-cover object-left-top"} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectBody({ pr }: { pr: Project }) {
  return (
    <div className="grid gap-8 pb-10 pt-2 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:pb-14">
      <Photo src={pr.image} alt={pr.alt} parallax={false} sizes="(max-width: 1024px) 92vw, 52vw" className={cn("bg-ink", pr.portrait ? "aspect-[4/3] bg-chalk" : "aspect-[16/9]")} imgClassName={pr.portrait ? "object-contain" : "object-cover object-top"} />
      <div className="flex flex-col gap-5">
        <p className="lead">{pr.problem}</p>
        <div className="body grid gap-3 text-steel">
          <p>{pr.did}</p>
          <p>{pr.decision}</p>
        </div>
        <p className="label">{pr.stack.join(", ")}</p>
        <div className="flex flex-wrap gap-x-6">
          {pr.live && (
            <a className="link" href={pr.live.href} target="_blank" rel="noopener">
              {pr.live.label} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
          {pr.github && (
            <a className="link" href={pr.github} target="_blank" rel="noopener" aria-label={`${pr.title} code on GitHub`}>
              Code <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
