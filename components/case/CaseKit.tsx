"use client";

import { motion, useScroll } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { InkIn, Lines, Rise } from "@/components/motion/kit";
import { Zoom } from "@/components/site/Zoom";
import { cn } from "@/lib/utils";

export type Chapter = {
  id: string;
  title: string;
  lead: string;
  body?: ReactNode;
  /** The part most readers can skip. */
  more?: { label: string; items: string[] };
  visual?: ReactNode;
};

/** Thin progress line across the top of a case study. */
export function Progress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[80] h-1 origin-left bg-optic" style={{ scaleX: scrollYProgress }} />;
}

export function Chapters({ chapters }: { chapters: Chapter[] }) {
  const [at, setAt] = useState(chapters[0].id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(e.target.id)), { rootMargin: "-30% 0px -65% 0px" });
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [chapters]);
  return (
    <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[13rem_minmax(0,1fr)] xl:gap-x-24">
      <nav aria-label="Chapters" className="hidden lg:block">
        <ol className="sticky top-28 py-2">
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={at === c.id ? "step" : undefined} className={cn("label flex min-h-9 items-center gap-3 transition-colors", at === c.id ? "text-ink" : "text-steel hover:text-ink")}>
                <span aria-hidden="true" className={cn("h-4 w-1.5 origin-bottom transition-all duration-500 ease-out", at === c.id ? "scale-y-150 bg-ink" : "bg-ink/25")} />
                {c.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div>
        {chapters.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-t`} className="border-t border-ink/25 pb-20 pt-8 lg:pb-32">
            <Lines id={`${c.id}-t`} lines={[c.title]} className="display d-md" />
            <p className="lead mt-5 max-w-[44rem]">{c.lead}</p>
            {c.body && <Rise className="body mt-5 grid max-w-[44rem] gap-4 text-steel">{c.body}</Rise>}
            {c.visual && <Rise className="mt-10">{c.visual}</Rise>}
            {c.more && (
              <details className="group mt-8 max-w-[44rem]">
                <summary className="flex min-h-12 items-center gap-3 font-semibold">
                  <Plus aria-hidden="true" className="h-5 w-5 transition-transform duration-500 group-open:rotate-45" /> {c.more.label}
                </summary>
                <ul className="body grid gap-2.5 pt-2 text-steel">
                  {c.more.items.map((i) => (
                    <li key={i} className="grid grid-cols-[1.1rem_1fr]">
                      <span aria-hidden="true" className="mt-[0.62em] h-[0.4rem] w-[0.4rem] bg-ink" />
                      {i}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

/** A screenshot that opens full size. */
export function Shot({ src, alt, title, w, h, className, sizes = "(max-width: 1024px) 92vw, 68vw", priority }: { src: string; alt: string; title: string; w: number; h: number; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <figure className={className}>
      <Zoom src={src} alt={alt} title={title} className="group block w-full cursor-zoom-in overflow-hidden bg-coal text-left">
        <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} className="h-auto w-full transition-transform duration-1000 ease-out group-hover:scale-[1.025]" />
      </Zoom>
      <figcaption className="label mt-2.5 text-steel">{title}</figcaption>
    </figure>
  );
}

/** A strip you scroll or swipe sideways. */
export function Strip({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [&>*]:w-[86%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[72%]">
      {children}
    </div>
  );
}

export function Reflection({ text, note }: { text: string; note?: string }) {
  return (
    <section data-tone="ink" className="bg-ink text-chalk">
      <div className="wrap py-28 lg:py-44">
        <InkIn className="display d-lg max-w-[18ch] !leading-[0.98]" text={text} />
        {note && <p className="body mt-10 max-w-[38rem] text-fog">{note}</p>}
      </div>
    </section>
  );
}

export function NextUp({ title, href, line }: { title: string; href: string; line: string }) {
  return (
    <section data-tone="paper" className="bg-optic text-ink">
      <Link href={href} className="group block">
        <div className="wrap flex items-end justify-between gap-5 py-16 lg:py-24">
          <div>
            <p className="body font-semibold">{line}</p>
            <p className="display d-xl mt-2 transition-transform duration-700 ease-out group-hover:translate-x-4">{title}</p>
          </div>
          <ArrowRight aria-hidden="true" className="mb-1 h-10 w-10 shrink-0 sm:h-14 sm:w-14 transition-transform duration-700 ease-out group-hover:translate-x-4 lg:h-24 lg:w-24" />
        </div>
      </Link>
    </section>
  );
}
