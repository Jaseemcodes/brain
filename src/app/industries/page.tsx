import type { Metadata } from "next";
import { CardGrid } from "@/components/ServiceViews";
import { CtaBand, PageHero, Section, SectionTitle } from "@/components/ui";
import { industries } from "@/lib/site";

export const metadata: Metadata = { title: "Industries", description: "Sectors where Brain On Rent advises on funding, legal matters and approvals." };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sector knowledge, not templates"
        intro="Each industry has its own lenders, laws and departments. We bring that context to every engagement."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      />
      <Section>
        <SectionTitle eyebrow="Where we work" title="Sectors we advise" />
        <CardGrid items={industries.map((i) => ({ title: i.name, text: i.text }))} />
      </Section>
      <CtaBand />
    </>
  );
}
