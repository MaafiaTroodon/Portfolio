"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { InkIn, Lines, Photo, Rise } from "@/components/motion/kit";
import { Zoom } from "@/components/site/Zoom";
import { credentials, studies } from "@/lib/content";

const o = (n: string) => `/photos/optimized/${n}.webp`;

export function AboutPage() {
  return (
    <>
      <header data-tone="paper" className="wrap grid gap-x-12 gap-y-10 pb-24 pt-32 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:pb-36 lg:pt-40">
        <Lines as="h1" lines={["Things that", "work in the", "real world"]} className="display d-xl" delay={0.1} />
        <Photo src={o("professional-headshot")} alt="Portrait of Malhar Mahajan in a navy suit and glasses." priority sizes="(max-width: 1024px) 92vw, 32vw" className="aspect-[4/5] w-full" imgClassName="object-[50%_20%]" />
      </header>

      <section data-tone="chalk" className="bg-chalk">
        <div className="wrap grid gap-x-20 gap-y-10 py-24 lg:grid-cols-[1.15fr_1fr] lg:py-40">
          <InkIn className="display d-md max-w-[20ch] lg:sticky lg:top-28 lg:self-start" text="What interests me most is the whole system around a problem, not only the code." />
          <Rise className="lead grid gap-6">
            <p>I’m a Computer Science co-op student at Dalhousie University in Halifax. I’ve built full-stack apps and backend services, kept technology running in live classrooms, supported students and faculty through ITS, and evaluated the models other people will rely on.</p>
            <p>At Portucana I worked directly with leadership to understand how people handled time off, approvals and company information, then helped turn that into working systems. It changed how I think about software: a solution is only useful when it fits the people, information and decisions around it.</p>
            <p>Outside work I keep building because I enjoy figuring things out. BullishAI became my largest independent project. Others have taken me into music streaming, augmented reality, Android, 3D web and games.</p>
            <p>I don’t belong to one narrow title. I like learning how systems fit together and making things people can use.</p>
          </Rise>
        </div>
      </section>

      <section data-tone="paper" aria-labelledby="edu">
        <div className="wrap py-24 lg:py-40">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <Lines id="edu" lines={["Computer Science", "at Dalhousie"]} className="display d-lg" />
            <div>
              <Image src="/photos/DalhousieLogo.webp" alt="Dalhousie University logo" width={200} height={84} className="h-20 w-auto object-contain" />
              <p className="mt-4 font-semibold">Bachelor of Computer Science, Co-op</p>
              <p className="label text-steel">January 2023 to April 2027, expected. Convocation May 2027.</p>
            </div>
          </div>
          <ul className="mt-14 grid gap-x-12 border-t border-ink/25 md:grid-cols-2">
            {studies.map((s) => (
              <li key={s.title} className="border-b border-ink/25 py-7">
                <h3 className="display d-sm">{s.title}</h3>
                <p className="body mt-3 text-steel">{s.text}</p>
                <p className="label mt-3">{s.topics}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
            <p className="body max-w-[34rem] text-steel">I chose co-op to see computer science outside assignments. It became a loop: ideas from class show up at work, and problems from work make class easier to understand.</p>
            <div className="grid gap-8 sm:grid-cols-2">
              {credentials.map((c) => (
                <div key={c.title}>
                  <h3 className="font-semibold leading-snug">{c.title}</h3>
                  <p className="label mt-1 text-steel">{c.by}</p>
                  <p className="label mt-2">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-tone="ink" className="bg-ink text-chalk" aria-labelledby="album">
        <div className="wrap py-24 lg:py-40">
          <Lines id="album" lines={["People, sites, courts"]} className="display d-lg" />
          <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-5">
            <Photo src={o("portucana-team-01")} alt="Malhar in a hard hat and safety vest at a construction site." sizes="(max-width: 1024px) 46vw, 40vw" className="aspect-[3/4] lg:col-span-5 lg:row-span-2 lg:aspect-auto" imgClassName="object-[40%_85%]" />
            <Photo src={o("court-six")} alt="Malhar walking along the net during a match." sizes="(max-width: 1024px) 46vw, 30vw" className="aspect-[3/4] lg:col-span-4" imgClassName="object-[50%_62%]" />
            <Photo src={o("court-bubble")} alt="Malhar with another player inside an indoor tennis bubble." sizes="(max-width: 1024px) 46vw, 24vw" className="aspect-[3/4] lg:col-span-3" imgClassName="object-[50%_60%]" />
            <Photo src={o("portucana-construction")} alt="Malhar holding a co-op certificate with two Portucana team members." sizes="(max-width: 1024px) 46vw, 30vw" className="aspect-[3/4] lg:col-span-4 lg:aspect-[4/3]" imgClassName="object-[60%_50%]" />
            <Photo src={o("portucana-team-02")} alt="Malhar with Portucana colleagues, certificate and trophy in hand." sizes="(max-width: 1024px) 92vw, 24vw" className="col-span-2 aspect-[4/3] lg:col-span-3 lg:aspect-auto" imgClassName="object-[60%_50%]" />
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <p className="lead max-w-[38rem] text-fog">Tennis has been with me since childhood. Some days I just want a racket, a court and a good match, and something completely different from a screen.</p>
            <div className="flex flex-col items-start">
              <Zoom src="/photos/optimized/certificate-awesomeness.webp" alt="Certificate of Awesomeness awarded to Malhar Mahajan." title="Certificate of Awesomeness" className="link">Certificate of Awesomeness, Portucana</Zoom>
              <Zoom src="/photos/Portucana/Appriciation%20certificate.pdf" alt="" pdf title="Certificate of Appreciation" className="link">Certificate of Appreciation, Portucana</Zoom>
              <Zoom src="/photos/optimized/worship-certificate.webp" alt="Letter of appreciation from the team behind MyWorship." title="MyWorship letter of appreciation" className="link">Letter of appreciation, MyWorship</Zoom>
            </div>
          </div>
        </div>
      </section>

      <section data-tone="paper" className="bg-optic">
        <Link href="/m2" className="group block">
          <div className="wrap flex items-end justify-between gap-8 py-16 lg:py-24">
            <div>
              <p className="body font-semibold">What I’m building now</p>
              <p className="display d-xl mt-2">M²</p>
            </div>
            <ArrowRight aria-hidden="true" className="h-14 w-14 transition-transform duration-700 ease-out group-hover:translate-x-4 lg:h-24 lg:w-24" />
          </div>
        </Link>
      </section>
    </>
  );
}
