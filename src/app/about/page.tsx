import type { Metadata } from "next";
import { CardGrid } from "@/components/ServiceViews";
import { CtaBand, PageHero, Reveal, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Why Brain On Rent brings financial, legal and liaisoning expertise together." };

const values = [
  { title: "Whole picture first", text: "Funding, legal exposure and approvals affect each other. We look at all three before advising on any one." },
  { title: "Straight answers", text: "If something will not work, we say so early, and explain what might." },
  { title: "Proper process", text: "Clean documentation and lawful channels, every time. Shortcuts cost more later." },
  { title: "Senior attention", text: "Your matter is handled by experienced people, not passed down a chain." },
  { title: "Confidentiality", text: "Financial and legal situations are sensitive. Information stays with the people who need it." },
  { title: "Follow-through", text: "Advice is only useful if it is acted on. We stay until the outcome is in hand." },
];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Experience you can rent"
        intro="Most growing businesses cannot keep a CFO, a corporate lawyer and an approvals expert on payroll. Brain On Rent gives you all three, when you need them."
        crumbs={[{ label: "About", href: "/about" }]}
      />
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight">Why “on rent”?</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-ink-soft sm:text-lg">
              <p>
                The hardest moments in a business, a large raise, a legal threat, a stalled approval, do not come every month. When
                they do, you need someone who has seen them many times.
              </p>
              <p>
                We built Brain On Rent so that this experience is available on demand: engaged for a project, a phase or an
                ongoing retainer, and focused only on getting your outcome.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
      <section className="bg-surface">
        <Section>
          <SectionTitle eyebrow="How we think" title="What you can expect from us" />
          <CardGrid items={values} />
        </Section>
      </section>
      <CtaBand />
    </>
  );
}
