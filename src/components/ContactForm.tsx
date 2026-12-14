"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const needs = ["Financial advisory", "Legal & corporate", "Corporate liaisoning", "Strategic advisory", "Not sure yet"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = site.contact.email;
    // TODO(client): replace with a real form endpoint (email service / CRM) before launch.
    if (email) {
      const body = ["name", "company", "phone", "email", "need", "message"].map((k) => `${k}: ${f.get(k) ?? ""}`).join("\n");
      window.location.href = `mailto:${email}?subject=${encodeURIComponent("Consultation request")}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-8" role="status">
        <h2 className="font-display text-2xl font-bold">Thank you.</h2>
        <p className="mt-2 text-ink-soft">
          {site.contact.email
            ? "Your email app has opened with the details. Send it and we will be in touch."
            : "This form is not yet connected to an inbox. Please add the business email in the site settings before launch."}
        </p>
      </div>
    );
  }

  const field = "mt-1.5 w-full rounded-2xl border border-line bg-paper px-4 py-3 text-base outline-none transition focus:border-sky focus:bg-surface focus:ring-4 focus:ring-sky/15";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8">
      <label className="text-sm font-medium">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-medium">
        Company
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="text-sm font-medium">
        Phone
        <input name="phone" type="tel" required autoComplete="tel" className={field} />
      </label>
      <label className="text-sm font-medium">
        Email
        <input name="email" type="email" autoComplete="email" className={field} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        What do you need help with?
        <select name="need" className={field} defaultValue={needs[0]}>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Briefly, what is the situation?
        <textarea name="message" rows={5} className={field} />
      </label>
      <button type="submit" className="rounded-full bg-gradient-to-b from-sky to-sky-deep px-7 py-4 font-semibold text-white transition hover:brightness-110 sm:col-span-2 sm:w-fit">
        Request a call back
      </button>
    </form>
  );
}
