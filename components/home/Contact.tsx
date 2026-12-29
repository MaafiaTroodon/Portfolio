"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { EASE, Lines, Rise } from "@/components/motion/kit";
import { resumes, site } from "@/lib/content";
import { contactSchema, type ContactFormData } from "@/lib/schemas";
import { cn } from "@/lib/utils";

const topics = [
  { id: "hire", label: "I’m hiring", subject: "Job opportunity", hint: "The role, the team and where it’s based." },
  { id: "m2", label: "M² project", subject: "M² project", hint: "What your business does, and what’s slowing it down." },
  { id: "freelance", label: "Freelance work", subject: "Freelance work", hint: "What you need built, and roughly when." },
  { id: "collab", label: "Collaborate", subject: "Collaboration", hint: "The idea, and where I’d fit." },
];

export function Contact() {
  return (
    <section id="contact" data-tone="chalk" aria-labelledby="contact-title" className="bg-chalk">
      <div className="wrap py-28 lg:py-44">
        <Lines id="contact-title" lines={["Let’s build", "something together"]} className="display d-lg" />
        <div className="mt-14 grid gap-x-20 gap-y-16 lg:mt-20 lg:grid-cols-[1.35fr_1fr]">
          <Form />
          <div className="flex flex-col gap-14">
            <Resumes />
            <Rise>
              <h3 className="display d-sm">Direct</h3>
              <ul className="mt-3 border-t border-ink/25">
                {[
                  ["Email", site.email, `mailto:${site.email}`],
                  ["LinkedIn", "malhar-mahajan", site.linkedin],
                  ["GitHub", "MaafiaTroodon", site.github],
                ].map(([k, v, href]) => (
                  <li key={k} className="border-b border-ink/25">
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="group flex min-h-14 items-center justify-between gap-4">
                      <span className="font-semibold">{k}</span>
                      <span className="label flex items-center gap-2 break-all text-right text-steel group-hover:text-ink">
                        {v} <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}

function Resumes() {
  const [at, setAt] = useState(0);
  return (
    <Rise>
      <div id="resume" className="scroll-mt-28">
        <h3 className="display d-sm">Resumes</h3>
        <ul className="mt-3 border-t border-ink/25">
          {resumes.map((r, i) => (
            <li key={r.file} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} className="relative border-b border-ink/25">
              {at === i && <motion.span layoutId="cv" aria-hidden="true" className="absolute inset-0 bg-optic" transition={{ duration: 0.45, ease: EASE }} />}
              <div className={cn("relative flex items-center justify-between gap-3 py-2 transition-[padding] duration-500 ease-out", at === i ? "px-4" : "px-0")}>
                <a href={r.file} target="_blank" rel="noopener" className="flex min-h-14 flex-1 flex-col justify-center" aria-label={`Open the ${r.label} resume`}>
                  <span className="font-semibold">{r.label}</span>
                  <span className={cn("label", at === i ? "text-ink" : "text-steel")}>{r.focus}</span>
                </a>
                <a href={r.file} download className="flex h-12 w-12 shrink-0 items-center justify-center hover:bg-ink hover:text-chalk" aria-label={`Download the ${r.label} resume`}>
                  <ArrowDownToLine aria-hidden="true" className="h-5 w-5" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Rise>
  );
}

function Form() {
  const [topic, setTopic] = useState(topics[0]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const { register, handleSubmit, formState, reset, setValue, getValues } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: topics[0].subject, message: "", honeypot: "", website: "" },
  });
  const { errors } = formState;

  const pick = (t: (typeof topics)[number]) => {
    setTopic(t);
    // Keep a subject the visitor typed; replace only the suggested ones.
    if (topics.some((x) => x.subject === getValues("subject")) || !getValues("subject")) setValue("subject", t.subject);
  };

  // Links such as /?topic=m2#contact choose the topic for you.
  useEffect(() => {
    const read = () => {
      const id = new URLSearchParams(window.location.search).get("topic");
      const t = topics.find((x) => x.id === id);
      if (t) pick(t);
    };
    read();
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href*='topic=']");
      if (a) setTimeout(read, 60);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once; pick only touches stable setters
  }, []);

  const send = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error();
      setStatus("sent");
      reset({ name: "", email: "", subject: topic.subject, message: "", honeypot: "", website: "" });
    } catch {
      setStatus("failed");
    }
  };

  const err = (k: "name" | "email" | "subject" | "message") =>
    errors[k] && (
      <p id={`${k}-err`} role="alert" className="label mt-1.5 text-[#A3230F]">
        {errors[k]?.message}
      </p>
    );
  const props = (k: "name" | "email" | "subject" | "message") => ({ id: k, ...register(k), "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined, className: "field" });

  return (
    <Rise>
      <form onSubmit={handleSubmit(send)} noValidate aria-label="Contact form">
        <fieldset>
          <legend className="font-semibold">What’s this about?</legend>
          <div className="mt-3 grid grid-cols-2 gap-1 xl:grid-cols-4">
            {topics.map((t) => (
              <label key={t.id} className="relative flex min-h-14 cursor-pointer items-center justify-center bg-paper px-2 text-center font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2">
                <input type="radio" name="topic" className="sr-only" checked={topic.id === t.id} onChange={() => pick(t)} />
                {topic.id === t.id && <motion.span layoutId="topic" aria-hidden="true" className="absolute inset-0 bg-ink" transition={{ duration: 0.45, ease: EASE }} />}
                <span className={cn("relative transition-colors", topic.id === t.id && "text-chalk")}>{t.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div aria-hidden="true" className="hidden">
          <input type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="font-semibold">Name</label>
            <input type="text" autoComplete="name" {...props("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="email" className="font-semibold">Email</label>
            <input type="email" autoComplete="email" inputMode="email" {...props("email")} />
            {err("email")}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="subject" className="font-semibold">Subject</label>
            <input type="text" {...props("subject")} />
            {err("subject")}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="font-semibold">Message</label>
            <textarea rows={4} placeholder={topic.hint} {...props("message")} />
            {err("message")}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" disabled={status === "sending"} className="btn-ink min-h-14 px-8 disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <div aria-live="polite" className="max-w-[26rem]">
            <AnimatePresence mode="wait">
              {status === "sent" && (
                <motion.p key="ok" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="bg-optic px-3 py-2 font-semibold">
                  Message sent. I’ll reply by email.
                </motion.p>
              )}
              {status === "failed" && (
                <motion.p key="no" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="font-semibold text-[#A3230F]">
                  That didn’t send. Your message is still here, so try again or email me directly.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </form>
    </Rise>
  );
}
