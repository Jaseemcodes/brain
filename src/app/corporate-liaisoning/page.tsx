import type { Metadata } from "next";
import { CardGrid } from "@/components/ServiceViews";
import { CtaBand, PageHero, Reveal, Section, SectionTitle } from "@/components/ui";
import { getPillar, liaisonServices } from "@/lib/site";

const p = getPillar("liaison");
export const metadata: Metadata = { title: "Corporate Liaisoning", description: p.summary };

const flow = ["Requirement mapped", "Documents prepared", "Application filed", "Queries answered", "Approval received"];

export default function Page() {
  return (
    <>
      <PageHero eyebrow={p.label} title={p.title} intro={p.summary} color={p.color} crumbs={[{ label: p.title, href: p.href }]} />
      <Section>
        <SectionTitle eyebrow="Services" title={p.tagline} text="We work through proper channels: complete paperwork, clear communication with departments and steady follow-up." />
        <CardGrid items={liaisonServices} color={p.color} />
      </Section>
      <section className="bg-surface">
        <Section>
          <SectionTitle eyebrow="The route" title="How a file moves with us" />
          <ol className="mt-10 grid gap-3 md:grid-cols-5">
            {flow.map((f, i) => (
              <Reveal key={f} delay={i * 0.08}>
                <li className="flex h-full items-center gap-3 rounded-2xl border border-line bg-paper p-4 md:flex-col md:items-start">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: p.color }}>
                    {i + 1}
                  </span>
                  <span className="text-sm font-semibold">{f}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>
      </section>
      <CtaBand title="Is an approval holding up your project?" />
    </>
  );
}
