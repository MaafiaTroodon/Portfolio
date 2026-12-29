"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EASE } from "@/components/motion/kit";
import { cn } from "@/lib/utils";

type State = "pending" | "approved" | "rejected" | "cancelled";
const START = 10;
const days = [
  { d: "Mon 13", v: 1 },
  { d: "Tue 14", v: 1 },
  { d: "Wed 15", v: 0.5 },
];
const total = 2.5;

/**
 * A working model of the leave portal's logic with made-up data.
 * Repeating an action does nothing the second time, which is the point of the real system.
 */
export function LeaveFlow({ className }: { className?: string }) {
  const [state, setState] = useState<State>("pending");
  const [log, setLog] = useState<string[]>(["Request submitted. The manager has been notified."]);
  const say = (line: string) => setLog((l) => [line, ...l].slice(0, 4));

  const approve = () => {
    if (state === "approved") return say("Approved already. Nothing deducted twice.");
    setState("approved");
    say("Approved. 2.5 days deducted, calendar updated, employee emailed.");
  };
  const reject = () => {
    setState("rejected");
    say("Rejected. Balance untouched, employee emailed.");
  };
  const cancel = () => {
    if (state === "cancelled") return say("Cancelled already. Nothing refunded twice.");
    setState("cancelled");
    say("Cancelled. 2.5 days returned, calendar entries removed.");
  };
  const reset = () => {
    setState("pending");
    setLog(["Request submitted. The manager has been notified."]);
  };

  const on = state === "approved";
  const balance = on ? START - total : START;
  const label = { pending: "Waiting for a manager", approved: "Approved", rejected: "Rejected", cancelled: "Cancelled" }[state];
  const act = "min-h-12 flex-1 whitespace-nowrap px-4 font-semibold transition-colors";

  return (
    <div className={cn("bg-chalk text-ink", className)} data-testid="leave-flow">
      <div className="flex items-start justify-between gap-4 border-b border-ink/15 p-5 sm:p-7">
        <div>
          <p className="font-semibold">Employee A</p>
          <p className="label text-steel">Vacation, three dates, 2.5 days</p>
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p key={label} aria-live="polite" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className={cn("label px-2.5 py-1", on ? "bg-optic" : state === "pending" ? "bg-paper" : "bg-ink text-chalk")}>
            {label}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="grid sm:grid-cols-[1fr_1.25fr]">
        <div className="border-b border-ink/15 p-5 sm:border-b-0 sm:border-r sm:p-7">
          <p className="label text-steel">Vacation balance</p>
          <div className="display mt-1 flex h-[1em] items-baseline overflow-hidden text-6xl sm:text-7xl">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={balance} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease: EASE }}>
                {balance.toFixed(1)}
              </motion.span>
            </AnimatePresence>
          </div>
          <div aria-hidden="true" className="mt-5 grid grid-cols-10 gap-1">
            {Array.from({ length: START }, (_, i) => {
              const used = on ? Math.max(0, Math.min(1, i + 1 - balance)) : 0;
              return (
                <span key={i} className="relative h-7 overflow-hidden bg-ink">
                  <motion.span className="absolute inset-0 origin-right bg-paper" initial={false} animate={{ scaleX: used }} transition={{ duration: 0.45, ease: EASE, delay: (START - i) * 0.05 }} />
                </span>
              );
            })}
          </div>
        </div>
        <div className="p-5 sm:p-7">
          <p className="label text-steel">Shared calendar</p>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {days.map((d, i) => (
              <div key={d.d} className="relative h-24 overflow-hidden bg-paper p-2.5">
                <motion.span aria-hidden="true" className="absolute inset-x-0 bottom-0 origin-bottom bg-optic" style={{ height: d.v === 1 ? "100%" : "50%" }} initial={false} animate={{ scaleY: on ? 1 : 0 }} transition={{ duration: 0.55, ease: EASE, delay: 0.25 + i * 0.09 }} />
                <span className="label relative block">{d.d}</span>
                <span className="label relative block text-steel">{d.v === 1 ? "Full day" : "Half day"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-ink/15 p-5 sm:p-7">
        {state === "pending" || state === "approved" ? (
          <button type="button" onClick={approve} className={cn(act, "bg-ink text-chalk hover:bg-optic hover:text-ink")}>
            {on ? "Approve again" : "Approve"}
          </button>
        ) : null}
        {state === "pending" && (
          <button type="button" onClick={reject} className={cn(act, "bg-paper hover:bg-ink hover:text-chalk")}>
            Reject
          </button>
        )}
        {(on || state === "cancelled") && (
          <button type="button" onClick={cancel} className={cn(act, "bg-paper hover:bg-ink hover:text-chalk")}>
            {on ? "Cancel request" : "Cancel again"}
          </button>
        )}
        {state !== "pending" && (
          <button type="button" onClick={reset} className={cn(act, "bg-paper hover:bg-ink hover:text-chalk")}>
            Start over
          </button>
        )}
      </div>

      <div className="h-[8.5rem] overflow-hidden bg-ink p-5 text-chalk sm:px-7" role="log" aria-label="What the system did">
        <AnimatePresence initial={false}>
          {log.slice(0, 3).map((line, i) => (
            <motion.p layout key={`${log.length}-${line}-${i}`} initial={{ opacity: 0, y: -10 }} animate={{ opacity: i ? 0.55 : 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="label pb-1.5">
              {line}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
