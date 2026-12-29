export const runtime = "edge";

import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/schemas";

const escapeHtml = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");

/** Stores the message in Neon and emails it through Resend. Succeeds if either one works. */
export async function POST(req: Request) {
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Invalid input" }, { status: 400 });

  // Bots fill hidden fields. Pretend it worked.
  if (parsed.data.honeypot || parsed.data.website) return NextResponse.json({ ok: true });

  const { name, email, subject, message } = parsed.data;
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0] || null;
  const ua = req.headers.get("user-agent") || null;

  let stored = false;
  try {
    const sql = neon(process.env.DATABASE_URL!);
    await sql`
      INSERT INTO contact_messages (name, email, subject, message, ip, user_agent)
      VALUES (${name}, ${email}, ${subject}, ${message}, ${ip}, ${ua});
    `;
    stored = true;
  } catch (e) {
    console.warn("Contact: database insert failed:", e instanceof Error ? e.message : e);
  }

  let emailed = false;
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY!).emails.send({
      from: process.env.EMAIL_FROM!,
      to: process.env.EMAIL_TO!,
      subject: `Contact: ${subject} — ${name}`,
      replyTo: email,
      html: `
        <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6">
          <h2 style="margin:0 0 8px">New contact form submission</h2>
          <p><b>Name:</b> ${escapeHtml(name)}</p>
          <p><b>Email:</b> ${escapeHtml(email)}</p>
          <p><b>Subject:</b> ${escapeHtml(subject)}</p>
          <p><b>Message:</b><br>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
          <hr/>
          <p style="color:#666"><small>IP: ${escapeHtml(ip ?? "-")} | UA: ${escapeHtml(ua ?? "-")}</small></p>
        </div>
      `,
    });
    // Resend reports failures in the result instead of throwing.
    if (error) throw new Error(error.message);
    emailed = true;
  } catch (e) {
    console.error("Contact: email failed:", e instanceof Error ? e.message : e);
  }

  if (!stored && !emailed) return NextResponse.json({ ok: false, error: "The message could not be delivered" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
