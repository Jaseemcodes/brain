import type { Metadata } from "next";
import { CtaBand, PageHero, Reveal, Section } from "@/components/ui";
import { insightTopics } from "@/lib/site";

export const metadata: Metadata = { title: "Insights", description: "Plain-language guides on funding, insolvency, restructuring and approvals." };

const tagColor: Record<string, string> = {
  Finance: "var(--finance)",
  Legal: "var(--legal)",
  Liaisoning: "var(--liaison)",
  Strategy: "var(--sky-deep)",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Plain-language guides"
        intro="Short, practical notes on funding, legal processes and approvals, written for business owners rather than specialists."
        crumbs={[{ label: "Insights", href: "/insights" }]}
      />
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insightTopics.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.05}>
              <article className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6">
                <span className="w-fit rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: tagColor[t.tag] }}>
                  {t.tag}
                </span>
                <h2 className="mt-4 font-display text-lg font-bold">{t.title}</h2>
                <p className="mt-2 flex-1 text-sm text-ink-soft">{t.text}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-soft">Coming soon</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand title="Need an answer before the article is out?" />
    </>
  );
}
