"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EASE } from "@/components/motion/kit";
import { cn } from "@/lib/utils";

const providers = ["Yahoo Finance", "Twelve Data", "Financial Modeling Prep", "Tiingo"];
// Invented prices, only here to draw a shape.
const candles = [
  [30, 44, 26, 48], [44, 38, 33, 50], [38, 52, 36, 57], [52, 49, 43, 58], [49, 63, 46, 66], [63, 58, 52, 69],
  [58, 71, 55, 74], [71, 66, 61, 77], [66, 79, 63, 83], [79, 75, 69, 86], [75, 88, 72, 92], [88, 84, 79, 95],
];

/** Knock providers offline and watch the chart request move down the line, as it does in the real code. */
export function Fallback() {
  const [down, setDown] = useState<string[]>([]);
  const [long, setLong] = useState(true);
  const chain = long ? providers : providers.slice(0, 2);
  const live = chain.find((p) => !down.includes(p));
  const at = live ? chain.indexOf(live) : chain.length;
  const toggle = (p: string) => setDown((d) => (d.includes(p) ? d.filter((x) => x !== p) : [...d, p]));

  return (
    <div className="grid bg-ink text-chalk lg:grid-cols-[1fr_1.15fr]" data-testid="fallback">
      <div className="p-5 sm:p-8">
        <div className="mb-6 grid grid-cols-2 gap-1" role="group" aria-label="Chart range">
          {[["One day", false], ["One year", true]].map(([l, v]) => (
            <button key={String(l)} type="button" aria-pressed={long === v} onClick={() => setLong(v as boolean)} className={cn("min-h-11 font-semibold transition-colors", long === v ? "bg-chalk text-ink" : "bg-chalk/10 hover:bg-chalk/20")}>
              {l}
            </button>
          ))}
        </div>
        <ol>
          {chain.map((p, i) => {
            const off = down.includes(p);
            const on = p === live;
            return (
              <li key={p} className="relative border-t border-chalk/20 last:border-b">
                {on && <motion.span layoutId="live" aria-hidden="true" className="absolute inset-0 bg-optic" transition={{ duration: 0.55, ease: EASE }} />}
                <button type="button" aria-pressed={!off} onClick={() => toggle(p)} aria-label={`${p}: ${off ? "offline, turn on" : "online, turn off"}`} className={cn("relative flex min-h-14 w-full items-center justify-between gap-4 px-4 text-left transition-colors", on && "text-ink", off && "text-fog")}>
                  <span className={cn("font-semibold", off && "line-through")}>{p}</span>
                  <span className="label">{off ? "Offline" : on ? "Answering" : i > at ? "Standing by" : "Ready"}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="label mt-4 text-fog">Pick a provider to take it offline.</p>
      </div>
      <div className="relative flex min-h-[20rem] flex-col border-t border-chalk/20 p-5 sm:p-8 lg:border-l lg:border-t-0">
        <p className="label text-fog" aria-live="polite">
          {live ? `Same chart, supplied by ${live}` : "Every provider is down, and the app says so"}
        </p>
        <AnimatePresence mode="wait">
          <motion.svg key={live ?? "none"} viewBox="0 0 240 110" className="mt-4 w-full flex-1" role="img" aria-label={live ? "Illustrative candlestick chart" : "Empty chart"} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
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
  );
}
