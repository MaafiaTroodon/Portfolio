"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { EASE } from "@/components/motion/kit";
import { cn } from "@/lib/utils";

type Node = { id: string; label: string; sub: string; x: number; y: number };
type Route = { id: string; label: string; path: string[]; text: string };

/** A system map. Pick a route and the parts it touches light up in order. */
export function SystemMap({ nodes, routes, cols, rows }: { nodes: Node[]; routes: Route[]; cols: number; rows: number }) {
  const [r, setR] = useState(routes[0]);
  const W = cols * 200;
  const H = rows * 120;
  const pos = (id: string) => {
    const n = nodes.find((x) => x.id === id)!;
    return [n.x * 200 + 100, n.y * 120 + 60];
  };
  const segs = r.path.slice(1).map((id, i) => {
    const [x1, y1] = pos(r.path[i]);
    const [x2, y2] = pos(id);
    const mx = (x1 + x2) / 2;
    return x1 === x2 || y1 === y2 ? `M${x1} ${y1}L${x2} ${y2}` : `M${x1} ${y1}L${mx} ${y1}L${mx} ${y2}L${x2} ${y2}`;
  });
  return (
    <div className="bg-ink text-chalk">
      <div role="group" aria-label="Choose a route" className="no-bar flex overflow-x-auto border-b border-chalk/20">
        {routes.map((x) => (
          <button key={x.id} type="button" aria-pressed={r.id === x.id} onClick={() => setR(x)} className={cn("min-h-14 flex-1 whitespace-nowrap px-5 font-semibold transition-colors", r.id === x.id ? "bg-optic text-ink" : "hover:bg-chalk/10")}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="hidden p-4 sm:block lg:p-8">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${r.label}: ${r.path.map((p) => nodes.find((n) => n.id === p)!.label).join(", then ")}`}>
          {segs.map((d, i) => (
            <motion.path key={r.id + i} d={d} fill="none" stroke="#D6F53A" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, ease: "easeInOut", delay: i * 0.38 }} />
          ))}
          {nodes.map((n) => {
            const i = r.path.indexOf(n.id);
            const on = i >= 0;
            return (
              <g key={n.id} transform={`translate(${n.x * 200 + 14} ${n.y * 120 + 24})`}>
                <motion.rect width="172" height="72" initial={false} animate={{ fill: on ? "#F6F7F3" : "#1E2220" }} transition={{ duration: 0.35, delay: on ? i * 0.38 : 0 }} />
                <motion.text x="14" y="32" fontSize="16.5" fontWeight="650" initial={false} animate={{ fill: on ? "#0C0E0D" : "#A2A89F" }} transition={{ duration: 0.35, delay: on ? i * 0.38 : 0 }}>
                  {n.label}
                </motion.text>
                <motion.text x="14" y="53" fontSize="13" initial={false} animate={{ fill: on ? "#4E534D" : "#7F857C" }} transition={{ duration: 0.35, delay: on ? i * 0.38 : 0 }}>
                  {n.sub}
                </motion.text>
              </g>
            );
          })}
        </svg>
      </div>
      <ol className="p-5 sm:hidden">
        {r.path.map((id, i) => {
          const n = nodes.find((x) => x.id === id)!;
          return (
            <motion.li key={r.id + id + i} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: EASE, delay: i * 0.1 }} className="relative border-l-2 border-optic py-2 pl-5">
              <span aria-hidden="true" className="absolute -left-[6px] top-4 h-2.5 w-2.5 bg-optic" />
              <p className="font-semibold">{n.label}</p>
              <p className="label text-fog">{n.sub}</p>
            </motion.li>
          );
        })}
      </ol>
      <p className="body min-h-[6.5rem] border-t border-chalk/20 p-5 text-fog lg:px-8" aria-live="polite">
        {r.text}
      </p>
    </div>
  );
}
