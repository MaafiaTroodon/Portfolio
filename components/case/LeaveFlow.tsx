"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { EASE } from "@/components/motion/kit";
import { cn } from "@/lib/utils";

type Part = "full" | "am" | "pm";
type Kind = "Vacation" | "Sick";
type Day = { d: number; part: Part; off?: boolean };
type Req = { id: number; kind: Kind; days: Day[]; status: "Pending" | "Approved" | "Rejected" | "Cancelled" };
type Service = "Power Apps" | "Power Automate" | "SharePoint" | "Outlook" | "Teams";

const services: { name: Service; job: string }[] = [
  { name: "Power Apps", job: "The screens you’re using" },
  { name: "Power Automate", job: "Runs the rules" },
  { name: "SharePoint", job: "Stores requests and balances" },
  { name: "Outlook", job: "Calendar and email" },
  { name: "Teams", job: "Notifies people" },
];
const START = { Vacation: 10, Sick: 5 };
const FIRST: Record<number, Part> = { 15: "full", 16: "full", 17: "am" };
const HELLO = "Three dates are picked for you. Tap any day to change it.";
// June 2026 starts on a Monday, so weekdays fall neatly into rows of five.
const weekdays = Array.from({ length: 30 }, (_, i) => i + 1).filter((d) => (d - 1) % 7 < 5);
const names = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const dow = (d: number) => names[(d - 1) % 7];
const next: Record<string, Part | null> = { none: "full", full: "am", am: "pm", pm: null };
const word = { full: "Full day", am: "Morning", pm: "Afternoon" };
const worth = (p: Part) => (p === "full" ? 1 : 0.5);
const sum = (days: Day[]) => days.reduce((n, x) => n + (x.off ? 0 : worth(x.part)), 0);
const amount = (n: number) => `${n} day${n === 1 ? "" : "s"}`;

/**
 * A working model of the leave portal's logic with made-up data.
 * Repeating an action does nothing the second time, which is the point of the real system.
 */
export function LeaveFlow({ className }: { className?: string }) {
  const [view, setView] = useState<"Employee" | "Manager">("Employee");
  const [kind, setKind] = useState<Kind>("Vacation");
  const [picks, setPicks] = useState(FIRST);
  const [reqs, setReqs] = useState<Req[]>([]);
  const [note, setNote] = useState(HELLO);
  const [did, setDid] = useState<Partial<Record<Service, string>>>({});
  const [turn, setTurn] = useState(0);

  // Balances come from the approved days themselves, so nothing can be counted twice.
  const used = (k: Kind, s: Req["status"]) => reqs.filter((r) => r.kind === k && r.status === s).reduce((n, r) => n + sum(r.days), 0);
  const balance = (k: Kind) => START[k] - used(k, "Approved");
  const free = balance(kind) - used(kind, "Pending");
  const chosen: Day[] = Object.entries(picks).map(([d, part]) => ({ d: +d, part }));
  const total = sum(chosen);
  const short = total > free;
  const waiting = reqs.filter((r) => r.status === "Pending").length;
  const booked = (d: number) => {
    const r = reqs.find((x) => (x.status === "Pending" || x.status === "Approved") && x.days.some((y) => y.d === d && !y.off));
    return r && { status: r.status, part: r.days.find((y) => y.d === d)!.part };
  };

  const tell = (line: string, work: Partial<Record<Service, string>>) => {
    setNote(line);
    setDid(work);
    setTurn((t) => t + 1);
  };
  const change = (id: number, to: Partial<Req>) => setReqs((all) => all.map((r) => (r.id === id ? { ...r, ...to } : r)));

  const tap = (d: number) => {
    const to = next[picks[d] ?? "none"];
    const rest = { ...picks };
    if (to) rest[d] = to;
    else delete rest[d];
    setPicks(rest);
  };
  const submit = () => {
    if (!total) return tell("Pick at least one day first.", { "Power Apps": "Asked for a date" });
    if (short) return tell(`Not enough ${kind.toLowerCase()} time. ${amount(free)} left, ${amount(total)} asked for.`, { "Power Apps": "Stopped it before sending" });
    const id = reqs.length + 1;
    setReqs([{ id, kind, days: chosen, status: "Pending" }, ...reqs]);
    setPicks({});
    tell(`Request ${id} sent. Now be the manager and decide.`, {
      "Power Apps": `Checked ${amount(total)} against the balance`,
      "Power Automate": "Started the request flow",
      SharePoint: `Saved request ${id} as pending`,
      Outlook: "Emailed the manager",
      Teams: "Told the manager",
    });
  };
  const approve = (r: Req) => {
    if (r.status === "Approved") return tell("Approved already. Nothing deducted twice.", { "Power Automate": "Saw it was done and stopped" });
    change(r.id, { status: "Approved" });
    tell(`Request ${r.id} approved. ${amount(sum(r.days))} deducted.`, {
      "Power Automate": "Ran the approval once",
      SharePoint: `Deducted ${amount(sum(r.days))}`,
      Outlook: `Added ${r.days.length} calendar entr${r.days.length === 1 ? "y" : "ies"}, emailed the employee`,
      Teams: "Told the employee",
    });
  };
  const reject = (r: Req) => {
    change(r.id, { status: "Rejected" });
    tell(`Request ${r.id} rejected. The balance never moved.`, { "Power Automate": "Closed the request", SharePoint: "Marked it rejected", Outlook: "Emailed the employee" });
  };
  const cancel = (r: Req) => {
    if (r.status === "Cancelled") return tell("Cancelled already. Nothing refunded twice.", { "Power Automate": "Saw it was done and stopped" });
    const back = sum(r.days);
    change(r.id, { status: "Cancelled" });
    tell(`Request ${r.id} cancelled. ${amount(back)} returned.`, { "Power Automate": "Undid the approval once", SharePoint: `Returned ${amount(back)}`, Outlook: "Removed the calendar entries, emailed both", Teams: "Told the manager" });
  };
  const cancelDay = (r: Req, x: Day) => {
    const days = r.days.map((y) => (y.d === x.d ? { ...y, off: true } : y));
    change(r.id, { days, status: days.every((y) => y.off) ? "Cancelled" : r.status });
    tell(`Only ${dow(x.d)} ${x.d} cancelled. ${amount(worth(x.part))} returned.`, { "Power Automate": "Undid one date", SharePoint: `Returned ${amount(worth(x.part))}`, Outlook: "Removed one calendar entry" });
  };
  const reset = () => {
    setView("Employee");
    setKind("Vacation");
    setPicks(FIRST);
    setReqs([]);
    setNote(HELLO);
    setDid({});
  };

  const tab = (on: boolean) => cn("min-h-12 px-4 font-semibold transition-colors", on ? "bg-ink text-chalk" : "bg-paper hover:bg-ink/15");
  const act = "min-h-11 flex-1 whitespace-nowrap px-4 font-semibold transition-colors";

  return (
    <div className={cn("bg-chalk text-ink shadow-[0_40px_80px_-50px_rgba(12,14,13,.5)]", className)} data-testid="leave-flow">
      <div role="group" aria-label="Who you are" className="grid grid-cols-2">
        {(["Employee", "Manager"] as const).map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={cn(tab(view === v), "min-h-14 text-lg")}>
            {v}
            {v === "Manager" && waiting > 0 && <span className="ml-2.5 inline-block min-w-6 bg-optic px-1.5 text-base text-ink">{waiting}<span className="sr-only"> waiting</span></span>}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-[1.25fr_1fr]">
        <div className="p-4 sm:p-7">
          <div className="flex items-baseline justify-between gap-4">
            <p className="display d-sm whitespace-nowrap">June 2026</p>
            <p className="label text-right text-steel">{view === "Employee" ? "Tap: full, morning, afternoon" : "Shared calendar"}</p>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-1">
            {names.map((n) => (
              <span key={n} aria-hidden="true" className="label pb-1 text-steel">{n}</span>
            ))}
            {weekdays.map((d) => {
              const b = booked(d);
              const part = b?.part ?? picks[d];
              const mine = !b && !!picks[d];
              const says = b ? b.status : mine ? word[picks[d]] : "";
              const lit = b?.status === "Approved";
              return (
                <button
                  key={d}
                  type="button"
                  disabled={!!b || view === "Manager"}
                  aria-pressed={mine}
                  aria-label={`${dow(d)} June ${d}${part ? `, ${word[part].toLowerCase()}` : ""}${b ? `, ${b.status.toLowerCase()}` : ""}`}
                  onClick={() => tap(d)}
                  className={cn("relative h-[3.6rem] overflow-hidden bg-paper p-1.5 text-left sm:h-[4.4rem] sm:p-2.5", !b && view === "Employee" && "hover:outline hover:outline-2 hover:-outline-offset-2 hover:outline-ink")}
                >
                  <motion.span
                    aria-hidden="true"
                    className={cn("absolute inset-x-0", lit ? "bg-optic" : b ? "bg-[repeating-linear-gradient(135deg,#0c0e0d2e_0_5px,transparent_5px_10px)]" : "bg-optic/60")}
                    initial={false}
                    animate={{ top: part === "pm" ? "50%" : "0%", height: part ? (part === "full" ? "100%" : "50%") : "0%" }}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                  <span className="relative block font-semibold leading-none">{d}</span>
                  <span className="relative mt-1.5 block text-[0.7rem] leading-none sm:text-[0.8rem]">{says}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col border-t border-ink/15 p-4 sm:p-7 md:border-l md:border-t-0">
          <div className="grid grid-cols-2 gap-1.5">
            {(["Vacation", "Sick"] as const).map((k) => (
              <div key={k} data-testid={`balance-${k.toLowerCase()}`} className="bg-paper p-3.5">
                <p className="label text-steel">{k} left</p>
                <div className="display mt-1 flex h-[1.05em] overflow-hidden text-[2.6rem]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={balance(k)} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.55, ease: EASE }}>
                      {balance(k).toFixed(1)}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>

          {view === "Employee" && (
            <div className="mt-5">
              <div role="group" aria-label="Type of leave" className="grid grid-cols-2 gap-1.5">
                {(["Vacation", "Sick"] as const).map((k) => (
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={tab(kind === k)}>
                    {k}
                  </button>
                ))}
              </div>
              <button type="button" onClick={submit} className={cn("mt-1.5 flex min-h-14 w-full items-center justify-between px-5 text-lg font-semibold transition-colors", short ? "bg-paper outline outline-2 -outline-offset-2 outline-ink" : "bg-optic hover:bg-ink hover:text-chalk")}>
                {short ? `Only ${amount(free)} left` : total ? `Request ${amount(total)}` : "Pick your days"}
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          )}

          <div className="no-bar mt-5 grid max-h-[21rem] flex-1 content-start gap-3 overflow-y-auto">
            {!reqs.length && <p className="body text-steel">{view === "Employee" ? "Your requests will appear here." : "Nothing to decide yet. Send a request as the employee first."}</p>}
            {reqs.map((r) => (
              <motion.div key={r.id} initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="border-t border-ink/25 pt-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{r.kind}, request {r.id}</p>
                  <motion.p key={r.status} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className={cn("label px-2", r.status === "Approved" ? "bg-optic" : r.status === "Pending" ? "bg-paper" : "bg-ink text-chalk")}>{r.status}</motion.p>
                </div>
                <ul className="mt-2 flex flex-wrap gap-1">
                  {r.days.map((x) => {
                    const text = `${dow(x.d)} ${x.d}${x.part === "full" ? "" : x.part === "am" ? " a.m." : " p.m."}`;
                    return (
                      <li key={x.d}>
                        {r.status === "Approved" && !x.off ? (
                          <button type="button" onClick={() => cancelDay(r, x)} aria-label={`Cancel ${text}`} className="label flex min-h-10 items-center gap-1.5 bg-paper px-2.5 hover:bg-ink hover:text-chalk">
                            {text} <X aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <span className={cn("label flex min-h-10 items-center bg-paper px-2.5", (x.off || r.status === "Cancelled") && "text-steel line-through")}>{text}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-2 flex gap-1.5">
                  {view === "Manager" && (r.status === "Pending" || r.status === "Approved") && (
                    <button type="button" onClick={() => approve(r)} className={cn(act, "bg-ink text-chalk hover:bg-optic hover:text-ink")}>
                      {r.status === "Approved" ? "Approve again" : "Approve"}
                    </button>
                  )}
                  {view === "Manager" && r.status === "Pending" && (
                    <button type="button" onClick={() => reject(r)} className={cn(act, "bg-paper hover:bg-ink hover:text-chalk")}>
                      Reject
                    </button>
                  )}
                  {(r.status === "Approved" || r.status === "Cancelled") && (
                    <button type="button" onClick={() => cancel(r)} className={cn(act, "bg-paper hover:bg-ink hover:text-chalk")}>
                      {r.status === "Approved" ? "Cancel all" : "Cancel again"}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-ink p-4 text-chalk sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p role="status" className="lead">{note}</p>
          <div className="flex gap-1.5">
            {view === "Employee" && waiting > 0 && (
              <button type="button" onClick={() => setView("Manager")} className="min-h-11 bg-optic px-4 font-semibold text-ink hover:bg-chalk">
                Be the manager
              </button>
            )}
            {reqs.length > 0 && (
              <button type="button" onClick={reset} className="min-h-11 bg-chalk/[.12] px-4 font-semibold hover:bg-chalk hover:text-ink">
                Start over
              </button>
            )}
          </div>
        </div>
        <ul aria-label="What each Microsoft 365 service did" className="mt-5 grid gap-1 sm:grid-cols-5">
          {services.map((s, i) => {
            const line = did[s.name];
            return (
              <li key={s.name} className="relative flex min-h-14 flex-wrap items-baseline justify-between gap-x-4 overflow-hidden bg-chalk/[.08] p-3 sm:block sm:min-h-[7.5rem]">
                {line && <motion.span key={turn} aria-hidden="true" className="absolute inset-0 origin-left bg-optic" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.45, ease: EASE, delay: i * 0.16 }} />}
                <span className={cn("relative block font-semibold leading-tight transition-colors duration-300", line && "text-ink")} style={{ transitionDelay: line ? `${i * 160}ms` : "0ms" }}>{s.name}</span>
                <span className={cn("label relative block transition-colors duration-300 sm:mt-2", line ? "text-ink" : "text-fog")} style={{ transitionDelay: line ? `${i * 160}ms` : "0ms" }}>{line ?? s.job}</span>
              </li>
            );
          })}
        </ul>
        <p className="label mt-4 text-fog">I built the real portal on these Microsoft 365 services. This is a simplified model of it, with made-up data.</p>
      </div>
    </div>
  );
}
