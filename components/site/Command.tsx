"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const places = [
  ["Home", "/#home"],
  ["Selected work", "/#projects"],
  ["BullishAI case study", "/projects/bullishai"],
  ["Portucana case study", "/experience/portucana"],
  ["Experience", "/#work-experience"],
  ["About", "/#about"],
  ["Full story, education and photos", "/about"],
  ["M² studio", "/m2"],
  ["Tennis", "/#beyond-screen"],
  ["Resumes", "/#resume"],
  ["Contact", "/#contact"],
];

/** Press Cmd or Ctrl + K to jump anywhere. */
export function Command() {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const found = useMemo(() => places.filter(([l]) => l.toLowerCase().includes(q.toLowerCase())), [q]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      setQ("");
      setAt(0);
      if (ref.current?.open) ref.current.close();
      else ref.current?.showModal();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  const go = (href: string) => {
    ref.current?.close();
    router.push(href);
  };
  return (
    <dialog ref={ref} aria-label="Go to" onClick={(e) => e.target === e.currentTarget && ref.current?.close()} className="mx-auto mt-[14vh] w-[min(92vw,34rem)] bg-chalk p-0 text-ink">
      <input
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setAt(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setAt((i) => (i + (e.key === "ArrowDown" ? 1 : -1) + found.length) % Math.max(found.length, 1));
          }
          if (e.key === "Enter" && found[at]) go(found[at][1]);
        }}
        aria-label="Search the site"
        placeholder="Go to…"
        className="w-full border-b border-ink/15 bg-transparent px-5 py-4 text-lg focus:outline-none"
      />
      <ul className="max-h-[50vh] overflow-y-auto py-2">
        {found.map(([label, href], i) => (
          <li key={href}>
            <button type="button" onClick={() => go(href)} onMouseEnter={() => setAt(i)} className={cn("flex min-h-11 w-full items-center px-5 text-left font-medium", i === at && "bg-optic")}>
              {label}
            </button>
          </li>
        ))}
        {!found.length && <li className="px-5 py-3 text-steel">Nothing by that name.</li>}
      </ul>
    </dialog>
  );
}
