import type { Metadata } from "next";
import { CardGrid } from "@/components/ServiceViews";
import { CtaBand, PageHero, Section, SectionTitle } from "@/components/ui";
import { strategicServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Strategic Advisory",
  description: "An experienced outside view on growth, turnaround and the decisions that shape your business.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Strategy"
        title="Strategic Advisory"
        intro="Big decisions rarely sit in one department. We bring finance, legal and on-ground realities into one view so you can decide with confidence."
        color="var(--sky-deep)"
        crumbs={[{ label: "Strategic Advisory", href: "/strategic-advisory" }]}
      />
      <Section>
        <SectionTitle eyebrow="Where we help" title="Thinking partners for the big calls" />
        <CardGrid items={strategicServices} color="var(--sky-deep)" />
      </Section>
      <CtaBand />
    </>
  );
}
