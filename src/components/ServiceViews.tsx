import Link from "next/link";
import { CtaBand, PageHero, Reveal, Section, SectionTitle } from "@/components/ui";
import type { Pillar, SubService } from "@/lib/site";

export function PillarOverview({ pillar }: { pillar: Pillar }) {
  return (
    <>
      <PageHero eyebrow={pillar.label} title={pillar.title} intro={pillar.summary} color={pillar.color} crumbs={[{ label: pillar.title, href: pillar.href }]} />
      <Section>
        <SectionTitle eyebrow="Services" title={pillar.tagline} />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pillar.children.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <Link
                href={`${pillar.href}/${c.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky/10"
              >
                <span className="font-display text-xs font-bold" style={{ color: pillar.color }}>
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{c.short}</p>
                <span className="mt-5 text-sm font-semibold transition-transform group-hover:translate-x-1" style={{ color: pillar.color }}>
                  Read more →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

export function ServiceDetail({ pillar, service }: { pillar: Pillar; service: SubService }) {
  const others = pillar.children.filter((c) => c.slug !== service.slug);
  return (
    <>
      <PageHero
        eyebrow={pillar.title}
        title={service.title}
        intro={service.intro}
        color={pillar.color}
        crumbs={[
          { label: pillar.title, href: pillar.href },
          { label: service.title, href: `${pillar.href}/${service.slug}` },
        ]}
      />
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <Block title="Where we help" items={service.helpWith} color={pillar.color} />
          <Block title="Call us when" items={service.callUsWhen} color={pillar.color} delay={0.08} />
          <Block title="What you get" items={service.deliverables} color={pillar.color} delay={0.16} />
        </div>
      </Section>
      <Section className="pt-0">
        <Reveal>
          <h2 className="font-display text-2xl font-bold">More in {pillar.title}</h2>
        </Reveal>
        <div className="mt-6 flex flex-wrap gap-3">
          {others.map((o) => (
            <Link key={o.slug} href={`${pillar.href}/${o.slug}`} className="rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium transition hover:border-sky hover:text-sky">
              {o.title}
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand title={`Discuss your ${service.title} requirement`} />
    </>
  );
}

function Block({ title, items, color, delay = 0 }: { title: string; items: string[]; color: string; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="h-full rounded-3xl border border-line bg-surface p-6">
        <h2 className="font-display text-lg font-bold">{title}</h2>
        <ul className="mt-4 space-y-3">
          {items.map((it) => (
            <li key={it} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
              {it}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function CardGrid({ items, color = "var(--sky)" }: { items: { title: string; text: string }[]; color?: string }) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <Reveal key={it.title} delay={i * 0.05}>
          <div className="h-full rounded-3xl border border-line bg-surface p-6">
            <span className="block h-1 w-10 rounded-full" style={{ background: color }} />
            <h3 className="mt-4 font-display text-lg font-bold">{it.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
