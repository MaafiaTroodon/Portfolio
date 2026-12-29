"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import { EASE } from "@/components/motion/kit";
import { nav, resumes, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Nav() {
  const path = usePathname();
  const reduce = useReduced();
  const [tone, setTone] = useState(path === "/m2" || path === "/projects/bullishai" || path === "/experience/portucana" ? "ink" : "paper");
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true);
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // The bar takes the tone of whatever section is behind it, and steps aside while reading.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
      setTop(y < 24);
      let next: string | undefined;
      for (const el of document.querySelectorAll<HTMLElement>("[data-tone]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= 44 && r.bottom > 44) next = el.dataset.tone;
      }
      if (next) setTone(next);
      let id = "";
      for (const n of nav) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) {
          if (!id || el.getBoundingClientRect().top > document.getElementById(id)!.getBoundingClientRect().top) id = n.id;
        }
      }
      setCurrent(path === "/m2" ? "m2" : path === "/about" ? "about" : path === "/experience/portucana" ? "work-experience" : path.startsWith("/projects") ? "projects" : id);
    };
    const on = () => void (frame ||= requestAnimationFrame(read));
    read();
    const late = setTimeout(read, 400);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(late);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path]);

  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panel.current) return;
      const items = [button.current!, ...panel.current.querySelectorAll<HTMLElement>("a[href]")];
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : at === items.length - 1 ? 0 : at + 1;
      e.preventDefault();
      items[next].focus();
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", key);
    };
  }, [open, close]);

  const ink = tone === "ink" || open;
  return (
    <>
      <a href="#main" className="fixed left-3 top-3 z-[90] -translate-y-24 bg-optic px-4 py-3 font-semibold text-ink focus:translate-y-0">
        Skip to content
      </a>
      <header
        className={cn("fixed inset-x-0 top-0 z-[70] transition-[transform,background-color,color] duration-500 ease-out focus-within:translate-y-0", hidden && !open && "-translate-y-full", ink ? "text-chalk" : "text-ink", open ? "bg-ink" : top ? (ink ? "bg-ink" : "bg-transparent") : ink ? "bg-ink/90 backdrop-blur-md" : tone === "chalk" ? "bg-chalk/90 backdrop-blur-md" : "bg-paper/90 backdrop-blur-md")}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" className="flex min-h-11 items-center gap-3.5" aria-label="Malhar Mahajan, home">
            <Mark className="h-8 w-auto" two={ink ? "#D6F53A" : "currentColor"} />
            <span className="font-semibold tracking-tight" style={{ fontStretch: "108%" }}>
              Malhar Mahajan
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link key={n.id} href={n.href} aria-current={current === n.id ? "true" : undefined} className="group relative flex min-h-11 items-center px-3.5 font-medium">
                <span className="relative">
                  {n.label}
                  {current === n.id && <motion.span layoutId={reduce ? undefined : "nav-dot"} className="absolute -right-2 top-0 h-1.5 w-1.5 bg-current" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                </span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/?topic=m2#contact" className={cn("btn hidden min-h-11 px-5 sm:inline-flex", ink ? "bg-optic text-ink hover:bg-chalk" : "bg-ink text-chalk hover:bg-optic hover:text-ink")}>
              Start a project
            </Link>
            <button ref={button} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)} className="flex h-11 min-w-[4.5rem] items-center justify-end font-semibold lg:hidden">
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="menu"
            className="fixed inset-0 z-[60] overflow-y-auto bg-ink pt-[4.5rem] text-chalk lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="wrap flex min-h-full flex-col justify-between gap-10 pb-10 pt-6">
              <ul>
                {nav.map((n, i) => (
                  <li key={n.id} className="overflow-hidden border-b border-chalk/15">
                    <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.18 + i * 0.05 }}>
                      <Link href={n.href} onClick={() => setOpen(false)} className="display flex items-center justify-between py-3.5 text-[2.6rem]">
                        {n.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="label mb-1 text-fog">Resumes</p>
                  {resumes.map((r) => (
                    <a key={r.file} href={r.file} target="_blank" rel="noopener" className="flex min-h-11 items-center font-semibold">
                      {r.label}
                    </a>
                  ))}
                </div>
                <div>
                  <p className="label mb-1 text-fog">Elsewhere</p>
                  {[["GitHub", site.github], ["LinkedIn", site.linkedin], ["Email", `mailto:${site.email}`]].map(([l, h]) => (
                    <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex min-h-11 items-center gap-1 font-semibold">
                      {l} <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-fog" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
