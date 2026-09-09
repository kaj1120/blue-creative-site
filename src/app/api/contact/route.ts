import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Contact form handler ("Get My FREE Audit").
 * Delivery, in order of preference:
 *  1. SMTP (SMTP_HOST / SMTP_USER / SMTP_PASS) – e.g. Google Workspace app password for info@bluecreativeus.com
 *  2. Resend (RESEND_API_KEY)
 *  3. Otherwise the submission is logged server-side (so the site keeps working before email is configured).
 */
export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (data.company_url) return NextResponse.json({ ok: true }); // honeypot
  if (!data.name || !data.email) return NextResponse.json({ ok: false }, { status: 400 });

  const to = process.env.CONTACT_TO ?? "info@bluecreativeus.com";
  const subject = `New brand audit request from ${data.name}`;
  const rows: Array<[string, string]> = [
    ["Name / Brand", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Website", data.website],
    ["Primary goal", data.goal],
    ["Company size", data.size],
    ["Message", data.message],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">${subject}</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666">${k}</td><td style="padding:6px 0">${escapeHtml(v || "-")}</td></tr>`)
    .join("")}</table>`;

  try {
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT ?? 465),
        secure: (process.env.SMTP_SECURE ?? "true") !== "false",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transport.sendMail({ from: process.env.CONTACT_FROM ?? process.env.SMTP_USER, to, replyTo: data.email, subject, text, html });
      return NextResponse.json({ ok: true, delivered: "smtp" });
    }

    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: process.env.CONTACT_FROM ?? "Blue Creative Website <onboarding@resend.dev>", to: [to], reply_to: data.email, subject, text, html }),
      });
      if (!res.ok) throw new Error(await res.text());
      return NextResponse.json({ ok: true, delivered: "resend" });
    }

    console.log("[contact] no email provider configured — submission:\n" + text);
    return NextResponse.json({ ok: true, delivered: false });
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}
