"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Power } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "@/components/motion/kit";
import { cn } from "@/lib/utils";
import { useReduced } from "@/lib/use-reduced";

const providers = ["Yahoo Finance", "Twelve Data", "Financial Modeling Prep", "Tiingo"];
// Invented prices, only here to draw a shape.
const candles = [
  [30, 44, 26, 48], [44, 38, 33, 50], [38, 52, 36, 57], [52, 49, 43, 58], [49, 63, 46, 66], [63, 58, 52, 69],
  [58, 71, 55, 74], [71, 66, 61, 77], [66, 79, 63, 83], [79, 75, 69, 86], [75, 88, 72, 92], [88, 84, 79, 95],
];

/** Break the provider that is answering and watch the request walk down the list until another one does. */
export function Fallback() {
  const reduce = useReduced();
  const [down, setDown] = useState<string[]>([]);
  const [long, setLong] = useState(true);
  const [asking, setAsking] = useState(0);
  const [why, setWhy] = useState("");
  const chain = long ? providers : providers.slice(0, 2);
  const found = chain.findIndex((p) => !down.includes(p));
  const at = found < 0 ? chain.length : found;
  // While the request is still travelling, `asking` is behind `at`.
  const now = reduce ? at : Math.min(asking, at);
  const busy = now < at;
  const live = busy ? undefined : chain[at];

  useEffect(() => {
    if (asking >= at) return;
    const t = setTimeout(() => setAsking((n) => n + 1), 650);
    return () => clearTimeout(t);
  }, [asking, at]);

  const toggle = (p: string) => {
    const off = !down.includes(p);
    const i = chain.indexOf(p);
    setDown(off ? [...down, p] : down.filter((x) => x !== p));
    if (off && i > at) return setWhy(`${p} is off, but the chart doesn’t need it yet: ${chain[at]} answers first.`);
    if (!off && i > at) return setWhy(`${p} is back, waiting in case ${chain[at]} fails.`);
    setWhy("");
    setAsking(0);
  };
  const range = (v: boolean) => {
    setLong(v);
    setWhy("");
    setAsking(0);
  };

  const line = busy ? `${chain[now]} didn’t answer. Trying the next one.` : live ? why || (at ? `${chain.slice(0, at).join(" and ")} failed. ${live} took over, and the chart stayed up.` : `All good. ${live} answers first.`) : "Every provider is down, so the app says so instead of showing a wrong price.";

  return (
    <div className="bg-ink text-chalk" data-testid="fallback">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-b border-chalk/20 p-5 sm:p-8">
        <p className="lead min-h-[3.2em] max-w-[30rem] sm:min-h-[2.8em]" role="status">{line}</p>
        {at < chain.length ? (
          <button type="button" disabled={busy} onClick={() => toggle(chain[at])} className="flex min-h-14 w-full items-center justify-center gap-3 bg-optic px-6 text-lg font-semibold text-ink transition-colors hover:bg-chalk sm:w-auto">
            <Power aria-hidden="true" className="h-5 w-5" />
            {busy ? "Switching" : `Break ${chain[at]}`}
          </button>
        ) : (
          <button type="button" onClick={() => { setDown([]); setWhy(""); setAsking(0); }} className="min-h-14 w-full bg-chalk px-6 text-lg font-semibold text-ink transition-colors hover:bg-optic sm:w-auto">
            Bring them all back
          </button>
        )}
      </div>
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="p-5 sm:p-8">
          <div className="mb-6 grid grid-cols-2 gap-1" role="group" aria-label="Chart range">
            {([["One day", false], ["One year", true]] as const).map(([l, v]) => (
              <button key={l} type="button" aria-pressed={long === v} onClick={() => range(v)} className={cn("min-h-11 font-semibold transition-colors", long === v ? "bg-chalk text-ink" : "bg-chalk/10 hover:bg-chalk/20")}>
                {l}
              </button>
            ))}
          </div>
          <ol>
            {chain.map((p, i) => {
              const off = down.includes(p);
              const on = p === live;
              const says = on ? "Answering" : busy && i === now ? "Asking" : off ? (i < now || !live ? "No answer" : "Off") : "Waiting";
              return (
                <li key={p} className={cn("relative flex items-center border-t border-chalk/20 last:border-b", on && "text-ink")}>
                  {on && <motion.span layoutId="live" aria-hidden="true" className="absolute inset-0 bg-optic" transition={{ duration: 0.5, ease: EASE }} />}
                  {busy && i === now && <motion.span aria-hidden="true" className="absolute inset-0 origin-left bg-chalk/20" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }} />}
                  <span className="relative min-w-0 flex-1 py-3 pl-4">
                    <span className={cn("block font-semibold leading-tight", off && "text-fog line-through")}>{i + 1}. {p}</span>
                    <span className={cn("label block", !on && "text-fog")}>{says}</span>
                  </span>
                  <button type="button" onClick={() => toggle(p)} aria-label={`Turn ${off ? "on" : "off"} ${p}`} className={cn("relative m-2 min-h-11 shrink-0 px-3.5 font-semibold transition-colors", on ? "bg-ink text-chalk hover:bg-coal" : off ? "bg-chalk text-ink hover:bg-optic" : "bg-chalk/[.12] hover:bg-chalk/25")}>
                    Turn {off ? "on" : "off"}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="relative flex min-h-[20rem] flex-col border-t border-chalk/20 p-5 sm:p-8 lg:border-l lg:border-t-0">
          <p className="display d-sm">{busy ? "Asking again" : live ? `Supplied by ${live}` : "Prices unavailable"}</p>
          <AnimatePresence mode="wait">
            <motion.svg key={live ?? (busy ? "busy" : "none")} viewBox="0 0 240 110" className="mt-4 w-full flex-1" role="img" aria-label={live ? "Illustrative candlestick chart" : "Empty chart"} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {[20, 50, 80].map((y) => (
                <line key={y} x1="0" x2="240" y1={y} y2={y} stroke="#F6F7F3" strokeOpacity=".12" />
              ))}
              {live &&
                candles.map(([o, c, l, h], i) => (
                  <motion.g key={i} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: i * 0.035 }}>
                    <line x1={12 + i * 19.5} x2={12 + i * 19.5} y1={106 - h} y2={106 - l} stroke="#F6F7F3" strokeOpacity=".6" />
                    <rect x={7 + i * 19.5} width="10" y={106 - Math.max(o, c)} height={Math.abs(o - c)} fill={c > o ? "#D6F53A" : "#F6F7F3"} />
                  </motion.g>
                ))}
            </motion.svg>
          </AnimatePresence>
          <p className="label mt-3 text-fog">Illustrative prices</p>
        </div>
      </div>
    </div>
  );
}
