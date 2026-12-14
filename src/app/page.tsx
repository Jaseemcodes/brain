import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import TrustStats from "@/components/TrustStats";
import StoryScenes from "@/components/StoryScenes";
import ExpertiseCards from "@/components/ExpertiseCards";
import { CtaBand, Reveal, Section, SectionTitle } from "@/components/ui";
import { industries } from "@/lib/site";

const steps = [
  { n: "01", t: "Listen", d: "A focused first conversation to understand the situation, the numbers and the deadlines." },
  { n: "02", t: "Diagnose", d: "We look at finance, legal and approvals together and name the real bottleneck." },
  { n: "03", t: "Plan", d: "A written plan with options, responsibilities and a realistic timeline." },
  { n: "04", t: "Execute", d: "We stay on it with lenders, counsel and departments until the outcome is reached." },
];

export default function Home() {
  return (
    <>
      <HomeHero />
      <TrustStats />
      <ExpertiseCards />
      <StoryScenes />

      <section className="bg-surface">
        <Section>
          <SectionTitle eyebrow="How we work" title="From first call to final sign-off" />
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
            <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block" />
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <li className="relative">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-sky bg-surface font-display text-sm font-bold text-sky">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>
      </section>

      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle eyebrow="Industries" title="Sectors we know from the inside" />
          <Link href="/industries" className="text-sm font-semibold text-sky">
            All industries →
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 0.04}>
              <span className="inline-block rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium">{ind.name}</span>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
