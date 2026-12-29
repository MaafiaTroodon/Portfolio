"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Lines, Rise } from "@/components/motion/kit";
import { site } from "@/lib/content";
import { contactSchema, type ContactFormData } from "@/lib/schemas";

export function Contact() {
  return (
    <section id="contact" data-tone="chalk" aria-labelledby="contact-title" className="bg-chalk">
      <div className="wrap py-28 lg:py-44">
        <Lines id="contact-title" lines={["Let’s build", "something together"]} className="display d-lg" />
        <div className="mt-14 grid gap-x-20 gap-y-16 lg:mt-20 lg:grid-cols-[1.35fr_1fr]">
          <Form />
          <div className="flex flex-col gap-14">
            <Rise>
              <p className="lead mb-10 max-w-[28rem]">I’m looking for software, data and automation roles, and I take on small business projects through M².</p>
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

function Form() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const { register, handleSubmit, formState, reset, setValue, getValues } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", honeypot: "", website: "" },
  });
  const { errors } = formState;

  // Links such as /?topic=m2#contact fill in the subject, unless the visitor already typed one.
  useEffect(() => {
    const read = () => {
      if (new URLSearchParams(window.location.search).get("topic") === "m2" && !getValues("subject")) setValue("subject", "M² project");
    };
    read();
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href*='topic=']");
      if (a) setTimeout(read, 60);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once; the form setters are stable
  }, []);

  const send = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error();
      setStatus("sent");
      reset({ name: "", email: "", subject: "", message: "", honeypot: "", website: "" });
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
        <div aria-hidden="true" className="hidden">
          <input type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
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
            <textarea rows={4} placeholder="A role, a project or a question. All welcome." {...props("message")} />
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
