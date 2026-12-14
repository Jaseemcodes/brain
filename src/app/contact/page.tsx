import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Book a consultation with Brain On Rent." };

export default function Page() {
  const { phone, email, address, whatsapp } = site.contact;
  const items = [
    phone && { label: "Call", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    whatsapp && { label: "WhatsApp", value: "Chat with us", href: `https://wa.me/${whatsapp}` },
    email && { label: "Email", value: email, href: `mailto:${email}` },
    address && { label: "Office", value: address },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what is going on"
        intro="Share a few details and the right person from our team will get back to you. Everything you share is kept confidential."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <Section className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <aside className="space-y-4">
          {items.map((it) => (
            <div key={it.label} className="rounded-3xl border border-line bg-surface p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{it.label}</p>
              {it.href ? (
                <a href={it.href} className="mt-1 block font-display text-lg font-semibold hover:text-sky">
                  {it.value}
                </a>
              ) : (
                <p className="mt-1 font-display text-lg font-semibold">{it.value}</p>
              )}
            </div>
          ))}
          <div className="rounded-3xl bg-night p-6 text-white">
            <p className="font-display text-lg font-semibold">What happens next</p>
            <ol className="mt-3 space-y-2 text-sm text-white/75">
              <li>1. We read your note and check for any conflict of interest.</li>
              <li>2. A short call to understand the situation.</li>
              <li>3. A clear proposal on scope, timeline and fees.</li>
            </ol>
          </div>
        </aside>
      </Section>
    </>
  );
}
