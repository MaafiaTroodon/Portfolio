"use client";

import { motion, useTransform } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { InkIn, Lines, Magnetic, Rise, useProgress } from "@/components/motion/kit";
import { Chapters, NextUp, Progress, Reflection, Shot, Strip, type Chapter } from "./CaseKit";
import { SystemMap } from "./Diagrams";
import { Fallback } from "./Fallback";

const o = (n: string) => `/photos/optimized/bullishai-${n}.webp`;
const LIVE = "https://bullishai.netlify.app/";
const CODE = "https://github.com/MaafiaTroodon/BullishAI";
const VIDEO = "https://youtu.be/EM9nBk9edVA";

const chapters: Chapter[] = [
  {
    id: "idea",
    title: "The idea",
    lead: "I kept checking the same market information across different sites, so I set out to put it in one place.",
    body: (
      <p>Each useful addition exposed the next systems problem. Watchlists needed reliable quotes. Portfolios needed live prices without losing cost basis. AI answers needed fresh facts. Alerts needed to run with no browser open. BullishAI grew by following those dependencies.</p>
    ),
  },
  {
    id: "system",
    title: "The system",
    lead: "The browser handles interaction. The server handles keys, providers, AI context and state.",
    visual: (
      <SystemMap
        cols={5}
        rows={3}
        nodes={[
          { id: "ui", label: "Browser", sub: "React, charts, SWR", x: 0, y: 1 },
          { id: "api", label: "Next.js API", sub: "83 route files", x: 1, y: 1 },
          { id: "norm", label: "Normaliser", sub: "One data shape", x: 2, y: 0 },
          { id: "data", label: "Market providers", sub: "Quotes, charts, news", x: 3, y: 0 },
          { id: "ctx", label: "Context builder", sub: "Facts for the model", x: 2, y: 1 },
          { id: "ai", label: "Groq, Llama 3.3", sub: "Research answers", x: 3, y: 1 },
          { id: "db", label: "PostgreSQL", sub: "Portfolio, alerts, users", x: 2, y: 2 },
          { id: "jobs", label: "Inngest", sub: "Scheduled work", x: 3, y: 2 },
          { id: "mail", label: "Resend", sub: "Alert emails", x: 4, y: 2 },
        ]}
        routes={[
          { id: "chart", label: "Load a chart", path: ["ui", "api", "norm", "data"], text: "The interface asks for a chart, not a vendor. The server picks a provider and returns every answer in the same shape." },
          { id: "ask", label: "Ask the AI", path: ["ui", "api", "ctx", "ai"], text: "The app works out the intent and tickers, gathers live prices, fundamentals, news and holdings, then hands the model those facts with the question. The model never fetches data itself." },
          { id: "trade", label: "Paper trade", path: ["ui", "api", "db"], text: "Simulated trades use parameterised SQL inside transactions with row locks, so a position and a wallet can’t disagree." },
          { id: "alert", label: "Price alert", path: ["db", "jobs", "mail"], text: "A scheduled job loads active alerts, checks current prices and sends an email when a condition is met, whether or not the site is open." },
        ]}
      />
    ),
    more: {
      label: "The full stack",
      items: [
        "Next.js 16 App Router, React, TypeScript and Tailwind.",
        "Neon PostgreSQL, with Prisma for sign-in and watchlists and direct SQL for portfolio work.",
        "Better Auth for email and password accounts with server sessions.",
        "Inngest for scheduled jobs, Resend for email, SWR for client data.",
        "Deployed on Netlify.",
      ],
    },
  },
  {
    id: "data",
    title: "When a provider fails",
    lead: "Financial APIs disagree about limits, fields and symbols, and they go down. So no chart depends on just one.",
    body: <p>If the first source doesn’t answer, the app quietly asks the next one, and the person looking at the chart never notices. One-day charts have two sources, longer ones have four. Break the one that’s answering and watch.</p>,
    visual: <Fallback />,
    more: {
      label: "How quotes and news work",
      items: [
        "Quotes use a prioritised fallback of Finnhub, Twelve Data and Alpha Vantage, and can return a short-lived cached value when all three are unavailable.",
        "A fuller quote asks several providers in parallel and fills missing fields, such as market cap or 52-week range, from whichever answered.",
        "The provider’s name travels with the result, so a failure is never invisible.",
        "News from several sources is de-duplicated by link and sorted newest first.",
      ],
    },
  },
  {
    id: "discovery",
    title: "Finding things",
    lead: "Movers, sectors and screens turn thousands of numbers into something you can scan.",
    visual: (
      <Strip label="Market discovery screens">
        <Shot src={o("heatmap")} alt="Market heatmap grouping companies by sector, coloured by performance." title="Market heatmap" w={1800} h={1031} />
        <Shot src={o("ai-powered")} alt="Market signals dashboard with market pulse, confidence meters and sector rotation." title="Market signals" w={1800} h={1034} />
        <Shot src={o("recommended")} alt="Grid of screened stock candidates with prices, movement and reason tags." title="Screened candidates" w={1800} h={1029} />
        <Shot src={o("best-value")} alt="Value screen with valuation, return on equity and growth measures." title="Value screen" w={1800} h={1084} />
        <Shot src={o("stable-growth")} alt="Stable growth screen with lower-volatility companies." title="Stable growth screen" w={1800} h={1089} />
        <Shot src={o("usa-canada")} alt="Live market preview with U.S. and Canadian markets, a stock chart and top stories." title="U.S. and Canadian markets" w={1800} h={1034} />
      </Strip>
    ),
  },
  {
    id: "ai",
    title: "The AI",
    lead: "The model gets facts first, and is told to say when something is missing.",
    body: <p>This is retrieval, not a vector database. Prompts require it to use supplied numbers, add risk notes, and separate research from personal advice.</p>,
    visual: <Shot src={o("analysis")} alt="Analysis hub with quick insights, recommended stocks, technical analysis and research tools." title="The analysis hub" w={1800} h={1035} />,
    more: {
      label: "What runs, and what’s an experiment",
      items: [
        "In use: Groq serving Llama 3.3 70B, with timeouts and a clear message when the service can’t respond.",
        "Integrated but not the default: Google Gemini.",
        "Experiments only: local model inference with PyTorch and Ollama, and a finance question-and-answer knowledge base.",
      ],
    },
  },
  {
    id: "portfolio",
    title: "The paper portfolio",
    lead: "Prices move. What you paid doesn’t.",
    body: <p>Positions keep their shares, average price and cost basis. Fresh quotes only ever change market value and unrealised return.</p>,
    visual: (
      <div className="grid gap-6">
        <Shot src={o("portfolio")} alt="Portfolio dashboard with total value, cost basis, return and a history chart." title="Portfolio analytics" w={1800} h={1033} />
        <div className="grid gap-6 sm:grid-cols-2">
          <Shot src={o("holdings")} alt="Holdings table with shares, average price, market value and return." title="Holdings" w={1800} h={1080} sizes="(max-width: 640px) 92vw, 34vw" />
          <Shot src={o("watchlist")} alt="Watchlist with tracked symbols, prices and daily changes." title="Watchlist" w={1800} h={1031} sizes="(max-width: 640px) 92vw, 34vw" />
        </div>
      </div>
    ),
    more: {
      label: "Honest edges",
      items: [
        "The main watchlist screen keeps symbols in local storage, while database-backed watchlists support the alert jobs. That mix reflects how the project evolved.",
        "Dividend processing is substantial but still evolving.",
        "Trading is simulated. BullishAI places no real orders and gives no personal financial advice.",
      ],
    },
  },
];

export function BullishCase() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const p = useProgress(ref, ["start start", "end start"]);
  const rotateX = useTransform(p, [0, 0.6], [38, 0]);
  const scale = useTransform(p, [0, 0.6], [0.92, 1]);
  return (
    <>
      <Progress />
      <header ref={ref} data-tone="ink" className="relative overflow-hidden bg-ink text-chalk">
        <div className="wrap pt-32 lg:pt-36">
          <Lines as="h1" lines={["BullishAI"]} className="display text-[clamp(3.6rem,15.2vw,17rem)]" delay={0.1} />
          <div className="mt-8 grid gap-x-16 gap-y-8 lg:mt-12 lg:grid-cols-[1.3fr_1fr]">
            <p className="lead max-w-[38rem]">A market research platform I designed, built and shipped alone, to learn how live data, AI and a real database behave when they have to work together.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:justify-end">
              <Magnetic>
                <a href={LIVE} target="_blank" rel="noopener" className="btn-optic">
                  Open BullishAI <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </Magnetic>
              <a href={CODE} target="_blank" rel="noopener" className="link">
                Code <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="wrap mt-10 [perspective:1400px] lg:mt-4">
          <motion.div style={reduce ? undefined : { rotateX, scale, transformOrigin: "50% 100%" }} className="will-change-transform">
            <Image src={o("home")} alt="BullishAI home screen with a live market ticker, product introduction and AI prompt." width={1800} height={1037} priority sizes="92vw" className="h-auto w-full" />
          </motion.div>
        </div>
      </header>

      <div data-tone="paper">
        <div className="wrap grid gap-10 py-24 lg:grid-cols-[1.5fr_1fr] lg:py-40">
          <InkIn className="display d-md max-w-[20ch]" text="The hard part was never drawing a stock chart." />
          <Rise>
            <dl className="grid grid-cols-3 gap-5 border-t border-ink/25 pt-5">
              {[["606", "commits"], ["1", "developer"], ["83", "API routes"]].map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse justify-end">
                  <dt className="label text-steel">{l}</dt>
                  <dd className="display d-md">{n}</dd>
                </div>
              ))}
            </dl>
            <p className="label mt-4 text-steel">Counted from the public repository, October 2025 to January 2026.</p>
          </Rise>
        </div>
        <Walkthrough />
        <div className="h-24 lg:h-40" />
        <Chapters chapters={chapters} />
      </div>
      <Reflection text="Make several imperfect systems behave like one understandable product." note="That’s what building BullishAI taught me. A chart depends on clean candles, an answer depends on real context, and a total depends on stored trades. Reliability lives at those boundaries." />
      <NextUp title="Portucana" href="/experience/portucana" line="Next case study" />
    </>
  );
}

/** Loads YouTube only after a click, so the page stays light and private. */
function Walkthrough() {
  const [on, setOn] = useState(false);
  return (
    <section aria-label="Video walkthrough" className="wrap">
      <div className="relative aspect-video overflow-hidden bg-ink text-chalk">
        {on ? (
          <iframe src="https://www.youtube-nocookie.com/embed/EM9nBk9edVA?autoplay=1" title="BullishAI video walkthrough" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 h-full w-full text-left">
            <Image src={o("ai-powered")} alt="" fill sizes="92vw" className="object-cover opacity-45 transition duration-1000 ease-out group-hover:scale-[1.03] group-hover:opacity-60" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
            <span className="absolute inset-x-5 bottom-5 flex items-center gap-4 sm:inset-x-10 sm:bottom-10 sm:gap-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-optic text-ink sm:h-20 sm:w-20">
                <Play aria-hidden="true" className="h-6 w-6 fill-current sm:h-8 sm:w-8" />
              </span>
              <span className="display d-md">Watch the walkthrough</span>
            </span>
          </button>
        )}
      </div>
      <a href={VIDEO} target="_blank" rel="noopener" className="link mt-3">
        Watch on YouTube <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </a>
    </section>
  );
}
