"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { EASE, Lines, Photo, Rise } from "@/components/motion/kit";
import { Zoom } from "@/components/site/Zoom";
import { earlierRoles, roles, span, type Role } from "@/lib/content";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";

// Months are counted from January 2023 = 0, as in lib/content.ts. The line starts in May 2025.
const FROM = 28;
const BUILT = 48;
const stay = () => () => {};
const month = () => Math.max(BUILT, (new Date().getFullYear() - 2023) * 12 + new Date().getMonth() + 1);
const useNow = () => useSyncExternalStore(stay, month, () => BUILT);
const name = (m: number, year = true) => new Date(Date.UTC(2023, m, 15)).toLocaleDateString("en-CA", { month: "short", timeZone: "UTC", ...(year && { year: "numeric" }) }).replace(".", "");

const by = (id: string) => roles.find((r) => r.id === id)!;
// Roles at the same employer sit together, newest first.
const groups = [["its", "classroom", "safety"], ["portucana"], ["handshake"], ["mercor"], ["outlier"], ["headstart"], ["myworship"]].map((ids) => ids.map(by));

export function Experience() {
  return (
    <section id="work-experience" data-tone="chalk" className="bg-chalk" aria-labelledby="exp-title">
      <div className="wrap pt-28 lg:pt-44">
        <Lines id="exp-title" lines={["Experience"]} className="display d-xl" />
        <Rise>
          <p className="lead mt-8 max-w-[44rem]">Nine roles since May 2025: support desks, AI labs, a construction company and a tennis bubble, much of it at the same time as a degree.</p>
        </Rise>
      </div>
      <Journey />
      <div className="wrap pb-28 lg:pb-44">
        {groups.map((g) => (g[0].id === "portucana" ? <Featured key="portucana" r={g[0]} /> : <Employer key={g[0].id} group={g} />))}
        <Earlier />
      </div>
    </section>
  );
}

/** Every role on one line of time. Point at a logo to see exactly when and how long. */
function Journey() {
  const now = useNow();
  const reduce = useReduced();
  const [at, setAt] = useState("its");
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  // On small screens the line is wider than the page, so begin at today's end of it.
  useEffect(() => {
    if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth;
  }, []);
  const r = by(at);
  const pct = (m: number) => ((m - FROM) / (now - FROM)) * 100;
  const months = (r.to ?? now) - r.from;
  const line = [...roles].sort((a, b) => a.from - b.from);
  return (
    <div className="mt-14 lg:mt-20">
      <div className="wrap">
        <div className="grid min-h-[9.5rem] items-end gap-x-10 gap-y-4 sm:grid-cols-[1fr_auto]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28, ease: EASE }}>
              <p className="display d-sm">{r.role}</p>
              <p className="body mt-1 text-steel">{r.org}</p>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={r.id} className="sm:text-right" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28, ease: EASE }}>
              <p className="display d-md whitespace-nowrap">{span(months)}{r.to === null && " so far"}</p>
              <p className="body mt-1 text-steel">{r.dates}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div ref={ref} className="no-bar mt-6 overflow-x-auto" tabIndex={-1}>
        <div className="mx-auto w-full min-w-[68rem] max-w-page px-[var(--gut)]">
          <div className="relative mr-16 h-[8.5rem]">
            <motion.span data-rv aria-hidden="true" className="absolute left-0 right-[-4rem] top-8 h-0.5 origin-left bg-ink/25" initial={{ scaleX: 0 }} animate={seen ? { scaleX: 1 } : undefined} transition={{ duration: 1.4, ease: EASE }} />
            <motion.span aria-hidden="true" className="absolute top-[1.8rem] h-2 bg-optic outline outline-1 outline-ink" initial={false} animate={{ left: `${pct(r.from)}%`, width: `calc(${pct(r.to ?? now) - pct(r.from)}% + ${r.to === null || r.to >= now ? "4rem" : "0rem"})` }} transition={{ duration: 0.6, ease: EASE }} />
            {line.map((x, i) => (
              <motion.button
                data-rv
                key={x.id}
                type="button"
                aria-pressed={at === x.id}
                aria-label={`${name(x.from)}: ${x.role}, ${x.org}, ${x.dates}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setAt(x.id)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setAt(x.id)}
                onClick={() => {
                  // On a touch screen the first tap shows the dates and the second opens the role.
                  if (at !== x.id) return setAt(x.id);
                  document.getElementById(`role-${x.id}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
                }}
                className="absolute top-0"
                style={{ left: `${pct(x.from)}%` }}
                initial={{ opacity: 0, y: 24 }}
                animate={seen ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.07 }}
              >
                <Logo src={x.id === "portucana" ? "/logos/portucana-mark.svg" : x.logo} org={x.org} className={cn("h-[3.4rem] w-[3.4rem] outline outline-1 transition-[transform,outline-color] duration-300 ease-out xl:h-16 xl:w-16", at === x.id ? "z-10 scale-110 outline-2 outline-ink" : "outline-ink/25")} />
                <span className={cn("label mt-3 block whitespace-nowrap text-left transition-colors", at === x.id ? "text-ink" : "text-steel")}>
                  {name(x.from, false)}
                  <span className="block">{name(x.from).split(" ").pop()}</span>
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Meta({ r }: { r: Role }) {
  const now = useNow();
  return (
    <p className="body mt-2 font-semibold">
      {r.dates}
      <span className="mx-2.5 inline-block bg-optic px-2 text-ink">{span((r.to ?? now) - r.from)}</span>
      <span className="whitespace-nowrap font-normal text-steel">{r.kind}, {r.place}</span>
    </p>
  );
}

function Body({ r, children }: { r: Role; children?: ReactNode }) {
  return (
    <>
      <p className="lead mt-5 max-w-[42rem]">{r.line}</p>
      <ul className="body mt-4 grid max-w-[46rem] gap-2.5 text-steel">
        {r.points.map((p) => (
          <li key={p} className="grid grid-cols-[1.1rem_1fr]">
            <span aria-hidden="true" className="mt-[0.62em] h-[0.4rem] w-[0.4rem] bg-ink" />
            {p}
          </li>
        ))}
      </ul>
      <Tools r={r} />
      {children}
    </>
  );
}

function Tools({ r, dark }: { r: Role; dark?: boolean }) {
  return (
    <ul aria-label="Skills used" className="mt-6 flex max-w-[46rem] flex-wrap gap-1.5">
      {r.tools.map((t) => (
        <li key={t} className={cn("label px-2.5 py-1", dark ? "bg-chalk/[.12]" : "bg-paper")}>{t}</li>
      ))}
    </ul>
  );
}

/** One employer, with every role held there under its logo. */
function Employer({ group }: { group: Role[] }) {
  const many = group.length > 1;
  const first = group[0];
  return (
    <article className="grid gap-x-12 gap-y-7 border-t border-ink/25 py-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-20 lg:py-20">
      <Rise className="lg:sticky lg:top-28 lg:self-start">
        <Logo src={first.logo} org={first.org} className="h-24 w-36 outline outline-1 outline-ink/15 lg:h-36 lg:w-52" />
      </Rise>
      <div>
        {many && (
          <Rise className="mb-10">
            <p className="display d-md">Dalhousie University</p>
            <p className="body mt-2 text-steel">Three roles since August 2025</p>
          </Rise>
        )}
        <ol className={cn(many && "relative grid gap-14 border-l-2 border-ink/20 pl-6 lg:gap-16 lg:pl-10")}>
          {group.map((r) => (
            <li key={r.id} id={`role-${r.id}`} data-testid="role" className="relative scroll-mt-28">
              {many && <span aria-hidden="true" className={cn("absolute -left-[calc(1.5rem+7px)] top-2 h-3 w-3 lg:-left-[calc(2.5rem+7px)]", r.to === null ? "bg-optic outline outline-1 outline-ink" : "bg-ink")} />}
              <Rise>
                <h3 className={cn("display", many ? "d-sm" : "d-md")}>{r.role}</h3>
                <p className="lead mt-2">{r.org}</p>
                <Meta r={r} />
                <Body r={r}>{r.id === "myworship" && <Worship />}</Body>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

/** The co-op gets the room it earned. */
function Featured({ r }: { r: Role }) {
  const now = useNow();
  return (
    <article id="role-portucana" data-testid="role" data-tone="ink" className="-mx-[var(--gut)] scroll-mt-20 bg-ink px-[var(--gut)] py-14 text-chalk lg:mx-0 lg:grid lg:grid-cols-[1.3fr_1fr] lg:gap-14 lg:p-14">
      <Rise>
        <Logo src={r.logo} org={r.org} className="h-24 w-52 lg:h-28 lg:w-64" />
        <h3 className="display d-md mt-9">{r.role}</h3>
        <p className="lead mt-2">{r.org}</p>
        <p className="body mt-2 font-semibold">
          {r.dates}
          <span className="mx-2.5 inline-block bg-optic px-2 text-ink">{span((r.to ?? now) - r.from)}</span>
          <span className="whitespace-nowrap font-normal text-fog">{r.kind}, {r.place}</span>
        </p>
        <p className="lead mt-6 max-w-[38rem]">{r.line}</p>
        <ul className="body mt-4 grid max-w-[42rem] gap-2.5 text-fog">
          {r.points.map((p) => (
            <li key={p} className="grid grid-cols-[1.1rem_1fr]">
              <span aria-hidden="true" className="mt-[0.62em] h-[0.4rem] w-[0.4rem] bg-optic" />
              {p}
            </li>
          ))}
        </ul>
        <Tools r={r} dark />
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
          <Link href={r.href!} className="btn-optic">
            Case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Zoom src="/photos/Portucana/Appriciation%20certificate.pdf" alt="" pdf title="Certificate of Appreciation" className="link">
            Certificate of Appreciation
          </Zoom>
        </div>
      </Rise>
      <div className="mt-12 grid grid-cols-2 gap-3 lg:mt-0 lg:grid-rows-[1.5fr_1fr]">
        <Photo src="/photos/optimized/portucana-team-01.webp" alt="Malhar in a hard hat and safety vest at a Portucana construction site in Halifax." sizes="(max-width: 1024px) 92vw, 36vw" className="col-span-2 aspect-[4/3.6] lg:aspect-auto" imgClassName="object-[40%_85%]" />
        <Photo src="/photos/optimized/portucana-construction.webp" alt="Malhar holding his co-op certificate with two members of the Portucana team." sizes="(max-width: 1024px) 46vw, 18vw" className="aspect-square lg:aspect-auto lg:min-h-[13rem]" imgClassName="object-[62%_50%]" />
        <Zoom src="/photos/optimized/certificate-awesomeness.webp" alt="Certificate of Awesomeness awarded to Malhar Mahajan by Portucana Construction Services." title="Certificate of Awesomeness" className="flex aspect-square flex-col justify-between bg-optic p-4 text-left text-ink transition-colors hover:bg-chalk lg:aspect-auto lg:p-5">
          <span className="body font-semibold leading-snug">“Genuinely great to work with”</span>
          <span className="label">See the Certificate of Awesomeness</span>
        </Zoom>
      </div>
    </article>
  );
}

function Worship() {
  return (
    <div className="mt-6 flex flex-wrap gap-x-7">
      <Zoom src="/photos/optimized/worship-certificate.webp" alt="Letter of appreciation from Empovation, the team behind MyWorship, recognising Malhar’s backend support." title="MyWorship letter of appreciation" className="link">
        Appreciation letter
      </Zoom>
      <Zoom src="/photos/optimized/worship-dashboard.webp" alt="MyWorship administrator dashboard with engagement analytics and quick actions." title="MyWorship admin dashboard" className="link">
        Dashboard
      </Zoom>
      <Zoom src="/photos/optimized/worship-mobile.webp" alt="MyWorship on a phone, with notifications, member activity and upcoming events." title="MyWorship on mobile" className="link">
        Mobile app
      </Zoom>
    </div>
  );
}

function Earlier() {
  const [on, setOn] = useState(false);
  return (
    <div className="mt-6 bg-paper lg:mt-10">
      <h3>
        <button type="button" aria-expanded={on} aria-controls="earlier" onClick={() => setOn(!on)} className="group flex w-full flex-wrap items-center gap-x-8 gap-y-5 p-5 text-left sm:p-8 lg:p-10">
          <span className="flex -space-x-3">
            {earlierRoles.map((e, i) => (
              <Logo key={e.org} src={e.logo} org={e.org} className="h-14 w-14 outline outline-2 outline-paper transition-transform duration-500 ease-out group-hover:translate-x-[var(--x)] lg:h-20 lg:w-20" style={{ "--x": `${i * 10}px` } as CSSProperties} />
            ))}
          </span>
          <span className="min-w-[14rem] flex-1">
            <span className="display d-sm block">Where I learned to work with people</span>
            <span className="body mt-1 block text-steel">Four customer-facing jobs, 2023 to 2025</span>
          </span>
          <Plus aria-hidden="true" className={cn("h-8 w-8 transition-transform duration-500 ease-out", on && "rotate-45")} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {on && (
          <motion.div id="earlier" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.65, ease: EASE }} className="overflow-hidden">
            <ul className="grid gap-1.5 px-5 sm:grid-cols-2 sm:px-8 lg:px-10 xl:grid-cols-4">
              {earlierRoles.map((e, i) => (
                <motion.li key={e.org} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 }} className="grid grid-cols-[7rem_1fr] items-center gap-5 bg-chalk p-3 sm:block sm:p-0">
                  <Logo src={e.logo} org={e.org} className="h-24 w-full sm:h-44" />
                  <div className="sm:p-5">
                    <p className="text-lg font-semibold leading-tight">{e.org}</p>
                    <p className="body mt-1 leading-snug text-steel">{e.role}</p>
                    <p className="label mt-2 sm:mt-4">{e.dates}</p>
                    <p className="label mt-1.5 inline-block bg-optic px-2">{span(e.months)}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
            <p className="lead max-w-[46rem] p-5 sm:p-8 lg:p-10">Food service and hospitality taught me to work quickly, talk to very different people and stay dependable when it gets busy.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
