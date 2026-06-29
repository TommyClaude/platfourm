"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/lib/site";

const projectTypes = [
  "New build",
  "Renovation / extension",
  "Commercial fitout",
  "Aged care / healthcare",
  "Education / childcare",
  "Other",
];

/**
 * A static-friendly enquiry form: on submit it composes a pre-filled email and
 * opens the visitor's mail client (no backend required). Swap the handler for a
 * form service later if server-side handling is needed.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const type = String(data.get("type") || "");
    const message = String(data.get("message") || "");

    const subject = `New enquiry${type ? ` — ${type}` : ""}${name ? ` from ${name}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Project type: ${type}`,
      "",
      message,
    ]
      .filter((l) => l !== null)
      .join("\n");

    window.location.href = `${contact.emailHref}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/70 outline-none transition focus:border-bright focus:ring-2 focus:ring-bright/25";
  const labelClass = "block text-sm font-semibold text-ink-700";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={fieldClass} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="04xx xxx xxx" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="type" className={labelClass}>
            Project type
          </label>
          <select id="type" name="type" defaultValue={projectTypes[0]} className={fieldClass}>
            {projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="A few details about what you have in mind, location and rough timing…"
          className={`${fieldClass} resize-y`}
        />
      </div>

      <button type="submit" className="btn btn-primary mt-1 w-full sm:w-auto">
        Send enquiry
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </button>

      {sent && (
        <p role="status" className="text-sm text-brand">
          Thanks! Your email app should have opened with your message ready to send. Prefer to
          call? {contact.phoneDisplay}.
        </p>
      )}
    </form>
  );
}
