"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Lines, Photo, Rise } from "@/components/motion/kit";
import { expertise } from "@/lib/content";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section id="about" data-tone="paper" aria-labelledby="about-title">
      <div className="wrap grid gap-x-16 gap-y-12 py-28 lg:grid-cols-[1fr_1.35fr] lg:py-44">
        <Photo src="/photos/optimized/professional-headshot.webp" alt="Portrait of Malhar Mahajan in a navy suit and glasses." sizes="(max-width: 1024px) 92vw, 40vw" className="aspect-[4/5] w-full lg:sticky lg:top-24 lg:self-start" imgClassName="object-[50%_20%]" />
        <div>
          <Lines id="about-title" lines={["Hey, I’m", "Malhar"]} className="display d-lg" />
          <Rise className="lead mt-10 max-w-[40rem] font-medium"><p>I’m a Computer Science co-op student at Dalhousie University with professional experience spanning software development, AI model evaluation, enterprise automation and IT systems.</p></Rise>
          <Rise className="body mt-6 grid max-w-[40rem] gap-4 text-steel">
            <p>I enjoy turning complex technical and business problems into practical solutions, from full-stack applications and intelligent workflows to Microsoft 365 systems and data-driven platforms.</p>
            <p>
              I’m also building{" "}
              <Link href="/m2" className="font-semibold text-ink underline decoration-optic decoration-[3px] underline-offset-4">
                M²
              </Link>
              , an independent technology initiative that helps businesses improve their digital presence, automate operations and use technology more effectively.
            </p>
          </Rise>
          <Rise className="mt-12 grid gap-6 border-t border-ink/25 pt-6 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="font-semibold">Bachelor of Computer Science, Co-op</p>
              <p className="label text-steel">Dalhousie University, Halifax. Started January 2023.</p>
            </div>
            <div>
              <p className="font-semibold">Finishing April 2027</p>
              <p className="label text-steel">Expected. Convocation May 2027.</p>
            </div>
          </Rise>
          <Link href="/about" className="link mt-8">
            The longer story, with photos <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <Expertise />
    </section>
  );
}

/** Each area stretches along the typeface's width axis when it has your attention. */
function Expertise() {
  const [at, setAt] = useState(0);
  return (
    <div className="wrap pb-28 lg:pb-44">
      <h2 className="display d-sm">What I work with</h2>
      <ul className="mt-6 border-t border-ink/25">
        {expertise.map((e, i) => (
          <li key={e.area} onPointerEnter={() => setAt(i)} className="grid items-baseline gap-x-10 gap-y-2 border-b border-ink/25 py-5 lg:grid-cols-[1.35fr_1fr] lg:py-6">
            <h3 className={cn("text-[clamp(1.7rem,3.6vw,3.6rem)] font-[620] leading-none tracking-[-0.045em] transition-[font-stretch] duration-700 ease-out", "[font-stretch:112%]", at === i ? "lg:[font-stretch:120%]" : "lg:[font-stretch:70%]")}>{e.area}</h3>
            <p className="body text-steel">{e.items.join(", ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
