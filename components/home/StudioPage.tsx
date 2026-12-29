"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MarkStage } from "@/components/mark/MarkStage";
import type { Finish } from "@/components/mark/MarkCanvas";
import { EASE, InkIn, Lines, Magnetic, Rise } from "@/components/motion/kit";
import { pairs, services } from "@/lib/content";
import { cn } from "@/lib/utils";

export function StudioPage() {
  return (
    <>
      <Pick />
      <Services />
      <How />
      <Playground />
      <section data-tone="paper" className="bg-optic text-ink">
        <div className="wrap flex flex-col items-start gap-10 py-24 lg:py-36">
          <Lines lines={["Let’s build", "something together"]} className="display d-lg" />
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Magnetic>
              <Link href="/?topic=m2#contact" className="btn min-h-14 bg-ink px-8 text-chalk hover:bg-chalk hover:text-ink">
                Tell me about it <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Magnetic>
            <p className="body max-w-[26rem]">You’ll talk to me directly. I’ll tell you honestly if it isn’t a fit.</p>
          </div>
        </div>
      </section>
    </>
  );
}

/** Choose two strokes and see what they make. That is the "squared" in M². */
function Pick() {
  const [picked, setPicked] = useState<number[]>([0, 1]);
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i].slice(-2)));
  const key = [...picked].sort().join("-");
  const pair = picked.length === 2 ? pairs[key] : null;
  return (
    <section data-tone="ink" className="bg-ink text-chalk" aria-labelledby="studio-title">
      <div className="wrap grid min-h-[100svh] gap-x-12 pb-12 pt-28 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-[1fr_auto] lg:pt-32">
        <div className="self-center">
          <Lines as="h1" id="studio-title" lines={["Technology", "that moves", "businesses", "forward"]} className="display d-lg" delay={0.1} />
          <p className="body mt-7 max-w-[32rem] text-fog">M² is my independent technology studio. It’s young, it’s one person, and it’s built on a simple idea: things get useful where disciplines meet.</p>
        </div>
        <MarkStage mode="pick" picked={picked} poster="/brand/m2-ink.webp" className="relative -mx-[var(--gut)] h-[46svh] lg:mx-0 lg:h-auto lg:min-h-[28rem]" />
        <div className="border-t border-chalk/25 pt-5 lg:col-span-2">
          <p className="font-semibold">Pick two strokes</p>
          <div className="mt-3 grid gap-x-12 gap-y-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div role="group" aria-label="Disciplines" className="grid grid-cols-2 gap-1 sm:grid-cols-4">
              {services.map((s, i) => (
                <button key={s.n} type="button" aria-pressed={picked.includes(i)} onClick={() => toggle(i)} className={cn("min-h-14 font-semibold transition-colors duration-300", picked.includes(i) ? "bg-optic text-ink" : "bg-chalk/10 hover:bg-chalk/20")}>
                  {s.short}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="min-h-[7rem] lg:min-h-[5.5rem]">
              <AnimatePresence mode="wait">
                <motion.div key={pair ? key : "none"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.32, ease: EASE }}>
                  <p className="display d-sm">{pair ? pair.title : "One more"}</p>
                  <p className="body mt-1.5 max-w-[34rem] text-fog">{pair ? pair.text : "Any two will do."}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section data-tone="paper" aria-label="Services">
      <div className="wrap py-28 lg:py-44">
        <InkIn className="display d-md max-w-[24ch]" text="Better digital experiences, fewer repetitive tasks, and smarter use of the tools you already pay for." />
        <ul className="mt-20 lg:mt-28">
          {services.map((s) => (
            <li key={s.n} className="grid gap-x-12 gap-y-4 border-t border-ink/25 py-9 lg:grid-cols-[5rem_1.5fr_1fr] lg:py-12">
              <p className="display d-sm pt-1 text-steel">{s.n}</p>
              <div>
                <Lines lines={[s.title]} className="display d-md" />
                <p className="lead mt-3 max-w-[28rem]">{s.line}</p>
              </div>
              <Rise>
                <ul className="body grid gap-1.5 text-steel lg:pt-2">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function How() {
  const proof = [
    { title: "A leave system, end to end", text: "Built during my co-op at a construction company, with approvals, balances, calendars and messages.", href: "/experience/portucana", cta: "Portucana case study" },
    { title: "A platform built alone", text: "BullishAI: live data, AI research and a paper portfolio, from first commit to deployment.", href: "/projects/bullishai", cta: "BullishAI case study" },
  ];
  return (
    <section data-tone="chalk" className="bg-chalk" aria-labelledby="proof-title">
      <div className="wrap py-28 lg:py-44">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <Lines id="proof-title" lines={["Where it", "comes from"]} className="display d-lg" />
          <p className="body max-w-[30rem] text-steel">M² is an early, independent initiative. These are my own co-op and personal projects, not M² client work, and they’re the best evidence of how I build.</p>
        </div>
        <ul className="mt-16 grid gap-1 lg:grid-cols-2">
          {proof.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="group flex h-full min-h-[20rem] flex-col justify-between gap-12 bg-paper p-6 transition-colors duration-500 hover:bg-ink hover:text-chalk lg:min-h-[26rem] lg:p-10">
                <h3 className="display d-md max-w-[12ch]">{p.title}</h3>
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <p className="body max-w-[26rem]">{p.text}</p>
                    <p className="mt-4 font-semibold">{p.cta}</p>
                  </div>
                  <ArrowRight aria-hidden="true" className="h-8 w-8 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-2" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const finishes: [Finish, string][] = [["chrome", "Chrome"], ["ink", "Graphite"], ["paint", "Match ball"], ["glass", "Glass"]];

function Playground() {
  const [finish, setFinish] = useState<Finish>("chrome");
  const [fold, setFold] = useState(0.95);
  const [spread, setSpread] = useState(0);
  const [live, setLive] = useState(false);
  return (
    <section data-tone="paper" aria-labelledby="play-title" className="relative overflow-hidden">
      <div className="wrap pb-16 pt-28 lg:pt-44">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines id="play-title" lines={["Go on, spin it"]} className="display d-lg" />
          <p className="body max-w-[24rem] text-steel">The monogram is code: four strokes and a 2, lit and rendered in your browser.</p>
        </div>
        <MarkStage mode="play" finish={finish} fold={fold} spread={spread} onLive={setLive} poster="/brand/m2-hero.webp" className="relative -mx-[var(--gut)] mt-6 h-[58svh] cursor-grab active:cursor-grabbing lg:h-[72svh]" />
        <div className={cn("grid gap-x-10 gap-y-6 border-t border-ink/25 pt-6 lg:grid-cols-[1.6fr_1fr_1fr] lg:items-center", !live && "hidden")}>
          <div role="group" aria-label="Finish" className="grid grid-cols-2 gap-1 sm:grid-cols-4">
            {finishes.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={finish === id} onClick={() => setFinish(id)} className={cn("min-h-12 font-semibold transition-colors", finish === id ? "bg-ink text-chalk" : "bg-chalk hover:bg-optic")}>
                {label}
              </button>
            ))}
          </div>
          <Slider label="Fold" value={fold} max={2.2} set={setFold} />
          <Slider label="Pull apart" value={spread} max={2} set={setSpread} />
        </div>
      </div>
    </section>
  );
}

function Slider({ label, value, max, set }: { label: string; value: number; max: number; set: (n: number) => void }) {
  return (
    <label className="flex min-h-12 items-center gap-4 font-semibold">
      <span className="w-24 shrink-0">{label}</span>
      <input type="range" min={0} max={max} step={0.05} value={value} onChange={(e) => set(Number(e.target.value))} className="h-11 w-full accent-ink" />
    </label>
  );
}
