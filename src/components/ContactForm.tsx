"use client";

import { useState, type FormEvent } from "react";
import { contactForm } from "@/content/site";
import { ChevronDownIcon } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="t-p text-muted">{label}</span>
      {children}
    </label>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-[12px] bg-bg p-10 text-center">
        <p className="t-h4 text-ink">Thanks! We got your request.</p>
        <p className="t-p mt-3 text-muted">We will contact you within 48 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2">
      <Field label="Name/Brand">
        <input name="name" required className="field" autoComplete="organization" />
      </Field>
      <Field label="Phone number">
        <input name="phone" type="tel" className="field" autoComplete="tel" />
      </Field>
      <Field label="Email">
        <input name="email" type="email" required className="field" autoComplete="email" />
      </Field>
      <Field label="Website URL">
        <input name="website" type="url" placeholder="" className="field" autoComplete="url" />
      </Field>
      <Field label="Primary Goal / Challenge">
        <span className="relative">
          <select name="goal" required defaultValue="" className="field appearance-none pr-10">
            <option value="" disabled>
              Select...
            </option>
            {contactForm.goals.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        </span>
      </Field>
      <Field label="Company Size">
        <span className="relative">
          <select name="size" required defaultValue="" className="field appearance-none pr-10">
            <option value="" disabled>
              Select...
            </option>
            {contactForm.sizes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        </span>
      </Field>
      <div className="md:col-span-2">
        <Field label="Message">
          <textarea name="message" rows={6} className="field resize-y" />
        </Field>
      </div>
      {/* honeypot */}
      <input name="company_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="t-p flex h-[44px] w-full items-center justify-center rounded-[4px] bg-blue text-white transition-colors hover:bg-blue-deep disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Get My FREE Audit"}
        </button>
        <p className="t-small mt-3 text-muted">*Your data is secure. We will contact you within 48 hours</p>
        {status === "error" && (
          <p className="t-small mt-2 text-red-600">Something went wrong. Please email us directly at info@bluecreativeus.com.</p>
        )}
      </div>
    </form>
  );
}
