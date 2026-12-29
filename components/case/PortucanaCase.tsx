"use client";

import { motion, useTransform } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { InkIn, Lines, Photo, Rise, useProgress } from "@/components/motion/kit";
import { Zoom } from "@/components/site/Zoom";
import { Chapters, NextUp, Progress, Reflection, Shot, type Chapter } from "./CaseKit";
import { SystemMap } from "./Diagrams";
import { LeaveFlow } from "./LeaveFlow";

const o = (n: string) => `/photos/optimized/portucana-${n}.webp`;

const chapters: Chapter[] = [
  {
    id: "problem",
    title: "The problem",
    lead: "Time-off requests travelled through conversations, separate messages and hand-kept balances. Everyone had to remember a piece of it.",
    body: (
      <p>Nobody handed me this as a ticket. I noticed it while learning how the company ran, took it to the CFO and owner, and spoke with the employees and managers who would use whatever replaced it.</p>
    ),
    more: {
      label: "The questions that became requirements",
      items: [
        "People: who can submit, approve, log directly, edit balances, cancel or administer?",
        "Policy: how do Vacation, Sick/PTO, full days, morning or afternoon half days and multi-date requests behave?",
        "State: what must happen once, and only once, when a request is approved, rejected or cancelled?",
        "Communication: who needs to hear what at submission, decision, calendar creation and cancellation?",
      ],
    },
  },
  {
    id: "system",
    title: "The system",
    lead: "Each tool got one job, and one request ID ties the work together across all of them.",
    visual: (
      <SystemMap
        cols={5}
        rows={3}
        nodes={[
          { id: "app", label: "Power Apps", sub: "What people see", x: 0, y: 1 },
          { id: "flow", label: "Power Automate", sub: "Rules and steps", x: 1, y: 1 },
          { id: "sp", label: "SharePoint", sub: "Requests and balances", x: 2, y: 0 },
          { id: "mgr", label: "Manager", sub: "Approve or reject", x: 2, y: 2 },
          { id: "cal", label: "Outlook", sub: "Shared calendar", x: 3, y: 1 },
          { id: "mail", label: "Email and Teams", sub: "The right message", x: 4, y: 1 },
          { id: "qb", label: "QuickBooks Online", sub: "Financial data", x: 3, y: 0 },
          { id: "pq", label: "Power Query", sub: "Shape and clean", x: 4, y: 0 },
          { id: "bi", label: "Power BI", sub: "Dashboards", x: 4, y: 2 },
        ]}
        routes={[
          { id: "ask", label: "Ask for time off", path: ["app", "flow", "sp", "mgr"], text: "The app checks the dates, day values and balance, writes the request to SharePoint, and tells the manager there’s a decision to make." },
          { id: "yes", label: "Approve it", path: ["mgr", "flow", "sp", "cal", "mail"], text: "Approval deducts the balance, creates one calendar record per day, and sends each audience the message meant for them." },
          { id: "undo", label: "Cancel it", path: ["app", "flow", "cal", "sp", "mail"], text: "Cancelling was harder than approving, because balances and calendars had already changed. One day or the whole request can be undone safely." },
          { id: "report", label: "Report on it", path: ["qb", "pq", "bi"], text: "Separate from the portal: QuickBooks Online data shaped in Power Query and shown in Power BI, covering revenue, expenses, margins, payables, receivables and project costs." },
        ]}
      />
    ),
  },
  {
    id: "play",
    title: "Try it yourself",
    lead: "Play both sides. Pick days as the employee, decide as the manager, and watch each Microsoft 365 service do its part.",
    body: <p>Then try to break it: approve the same request twice, cancel a single day, or ask for more time than is left.</p>,
    visual: <LeaveFlow />,
  },
  {
    id: "app",
    title: "The app",
    lead: "Policy is explained at the moment you need it, not buried inside an automation.",
    visual: (
      <div className="grid grid-cols-2 gap-4 lg:gap-8">
        <Shot src={o("home-page")} alt="Employee home screen of the portal with illustrative leave balances." title="An employee’s home: balances and next steps" w={953} h={1651} sizes="(max-width: 1024px) 46vw, 32vw" />
        <Shot src={o("my-employees")} alt="Manager screen listing employees with illustrative balances and actions." title="A manager’s view: their own team, and nothing else" w={943} h={1668} sizes="(max-width: 1024px) 46vw, 32vw" className="mt-16 lg:mt-32" />
      </div>
    ),
    more: {
      label: "What each role can do",
      items: [
        "Employee: request time off, track status, review approvals and cancel eligible approved dates.",
        "Manager: see direct reports, review pending requests, approve or reject, log time off and edit balances.",
        "Administrator: broader setup, employee records, operational lists and exceptions.",
        "Requests support several dates at once, full days worth 1.0, morning or afternoon half days worth 0.5, and comments.",
      ],
    },
  },
  {
    id: "automation",
    title: "The automation",
    lead: "Six Power Automate flows do the work between tools. The main one carries a request from start to finish.",
    body: <p>Multi-date requests, half days and retries meant one rule mattered above all: doing something twice must never count twice. You can test that rule in <a href="#play" className="underline underline-offset-4 hover:text-ink">the playable version</a>.</p>,
    visual: (
      <div className="grid gap-6 sm:grid-cols-[1.25fr_1fr] sm:items-start">
          <Shot src={o("main-flow")} alt="Main Power Automate workflow with nested conditions and processing branches." title="The main request flow" w={1274} h={1646} sizes="(max-width: 640px) 92vw, 38vw" />
          <Shot src={o("rollover")} alt="Scheduled flow that creates missing leave-year records for active employees." title="The yearly rollover" w={820} h={909} sizes="(max-width: 640px) 92vw, 30vw" />
      </div>
    ),
    more: {
      label: "How it stays consistent",
      items: [
        "Each request carries flags that record whether approval, calendar creation, cancellation and balance return have already happened.",
        "Those flags guard against double deductions, duplicate calendar events, repeated notifications and double refunds.",
        "The yearly rollover doesn’t reset balances. It checks active employees and creates only the missing record for the new year, so history stays intact.",
        "Structured results go back to Power Apps when someone needs an answer right away.",
      ],
    },
  },
  {
    id: "data",
    title: "The record",
    lead: "SharePoint holds the operational data: balances, requests, dates, calendar entries and settings.",
    visual: (
      <div className="grid gap-6">
        <Shot src={o("calendar")} alt="Shared vacation calendar with neutral employee labels." title="Approved leave on the shared calendar" w={1945} h={809} />
        <Shot src={o("sharepoint-list")} alt="SharePoint list with request IDs, dates, day values and processing state." title="The same leave as data, linked back to each request" w={1913} h={822} />
      </div>
    ),
  },
  {
    id: "messages",
    title: "The messages",
    lead: "Employees, managers and administrators each hear only what they need, in plain language.",
    visual: (
      <div className="grid gap-6 lg:grid-cols-3">
        <Shot src={o("submission-email")} alt="Request submission email with neutral details." title="Submitted" w={1483} h={1061} sizes="(max-width: 1024px) 92vw, 22vw" />
        <Shot src={o("approved-email")} alt="Approval email with neutral details." title="Approved" w={1366} h={1152} sizes="(max-width: 1024px) 92vw, 22vw" />
        <Shot src={o("cancelled-email")} alt="Cancellation email with neutral details." title="Cancelled" w={1443} h={1090} sizes="(max-width: 1024px) 92vw, 22vw" />
      </div>
    ),
  },
  {
    id: "testing",
    title: "The testing",
    lead: "Most of the hard work was in what happens when things go wrong, repeat, or cross into a new year.",
    more: {
      label: "What I tested",
      items: [
        "Valid and invalid requests as an employee, a manager and an administrator.",
        "Full days, half days, mixed multi-date requests and insufficient balances.",
        "Approval, rejection, direct manager entry, single-day cancellation and full cancellation.",
        "Retries and duplicate processing, year boundaries, calendar consistency and notification accuracy.",
      ],
    },
  },
  {
    id: "beyond",
    title: "Beyond the portal",
    lead: "The co-op also covered reporting and the company’s move to Microsoft 365.",
    more: {
      label: "Reporting, migration and exploration",
      items: [
        "Built Power BI reporting from QuickBooks Online data with Power Query and Excel, and assisted with API integration for automated reports.",
        "Supported the move from Google Workspace: mailboxes, calendars, contacts, migration batches and authentication.",
        "Helped administer shared mailboxes and calendars, users, groups, permissions, licences and DNS changes.",
        "Explored retrieval-based AI search over company information. That stayed exploratory and never went into production.",
      ],
    },
  },
];

export function PortucanaCase() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const p = useProgress(ref, ["start start", "end start"]);
  const y = useTransform(p, [0, 1], ["0%", "16%"]);
  const scale = useTransform(p, [0, 1], [1, 1.12]);
  return (
    <>
      <Progress />
      <header ref={ref} data-tone="ink" className="relative overflow-hidden bg-ink text-chalk">
        <div className="wrap grid gap-x-12 gap-y-10 pb-14 pt-32 lg:min-h-[100svh] lg:grid-cols-[1.35fr_1fr] lg:pb-20 lg:pt-36">
          <div className="flex flex-col justify-between gap-12">
            <Lines as="h1" lines={["Time off,", "handled"]} className="display d-xl" delay={0.1} />
            <div className="max-w-[40rem]">
              <p className="lead">I spotted a process problem in a construction company, proposed the fix, then designed and built it.</p>
              <a href="#play" className="btn-optic mt-7">
                Play with it <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
              <dl className="mt-8 grid gap-5 border-t border-chalk/25 pt-5 sm:grid-cols-3">
                {[["Company", "Portucana Construction Services Limited"], ["Role", "Systems & Data Analyst Co-op"], ["When", "May – Aug 2026, Halifax"]].map(([k, v]) => (
                  <div key={k}>
                    <dt className="label text-fog">{k}</dt>
                    <dd className="font-semibold leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="relative min-h-[70vw] overflow-hidden lg:min-h-0">
            <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale }}>
              <Photo src={o("team-01")} alt="Malhar in a hard hat and safety vest at a Portucana construction site in Halifax." priority parallax={false} sizes="(max-width: 1024px) 92vw, 42vw" className="h-full w-full" imgClassName="object-[40%_85%]" />
            </motion.div>
          </div>
        </div>
      </header>

      <div data-tone="paper">
        <div className="wrap py-24 lg:py-40">
          <InkIn className="display d-md max-w-[24ch]" text="One path from a request, to a decision, to a balance, a calendar entry and a clear message." />
        </div>
        <Chapters chapters={chapters} />
      </div>

      <section data-tone="chalk" className="bg-chalk" aria-labelledby="thanks">
        <div className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_1.4fr] lg:py-36">
          <div>
            <Lines id="thanks" lines={["Certificate of", "Awesomeness"]} className="display d-md" />
            <Rise>
              <blockquote className="lead mt-8 max-w-[34rem]">“…in recognition of being genuinely great to work with and making Portucana Construction Services the kind of place where people actually want to be.”</blockquote>
              <p className="label mt-3 text-steel">From the certificate, which also mentions killer tennis skills</p>
              <div className="mt-6 flex flex-wrap gap-x-6">
                <Zoom src="/photos/optimized/certificate-awesomeness.webp" alt="Certificate of Awesomeness awarded to Malhar Mahajan." title="Certificate of Awesomeness" className="link">
                  See the certificate
                </Zoom>
                <Zoom src="/photos/Portucana/Appriciation%20certificate.pdf" alt="" pdf title="Certificate of Appreciation" className="link">
                  Certificate of Appreciation
                </Zoom>
              </div>
            </Rise>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
            <Photo src={o("construction")} alt="Malhar holding his co-op certificate with two members of the Portucana team." sizes="(max-width: 640px) 92vw, 30vw" className="aspect-[4/5]" imgClassName="object-[62%_50%]" />
            <Photo src={o("team-02")} alt="Malhar with two Portucana colleagues, certificate and trophy in hand." sizes="(max-width: 640px) 92vw, 30vw" className="aspect-[4/5] sm:mt-16" imgClassName="object-[60%_50%]" />
          </div>
        </div>
      </section>

      <Reflection text="I do my best work between people, process, data and code." note="The valuable part wasn’t learning another platform. It was earning enough context to define the problem properly, then carrying the solution through real testing and handoff." />
      <NextUp title="BullishAI" href="/projects/bullishai" line="Next case study" />
    </>
  );
}
