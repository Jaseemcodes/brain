import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui";

type Card = { title: string; text: string; href: string; image: string; Icon: () => React.ReactNode };

const cards: Card[] = [
  {
    title: "Financial Advisory",
    text: "Capital, funding, restructuring and financial solutions.",
    href: "/financial-advisory",
    image: "/brand/expertise-financial.jpg",
    Icon: CoinsIcon,
  },
  {
    title: "Legal & Corporate Services",
    text: "Corporate law, disputes, compliance and transactions.",
    href: "/legal-corporate",
    image: "/brand/expertise-legal.jpg",
    Icon: ScalesIcon,
  },
  {
    title: "NCLT & Insolvency",
    text: "IBC, insolvency, resolution and restructuring matters.",
    href: "/legal-corporate/nclt-advisory",
    image: "/brand/expertise-nclt.jpg",
    Icon: PillarIcon,
  },
  {
    title: "Corporate Liaisoning",
    text: "Institutional coordination, approvals and regulatory support.",
    href: "/corporate-liaisoning",
    image: "/brand/expertise-liaisoning.jpg",
    Icon: HandshakeIcon,
  },
  {
    title: "Strategic Advisory",
    text: "Business expansion, partnerships, acquisitions and growth strategy.",
    href: "/strategic-advisory",
    image: "/brand/expertise-strategic.jpg",
    Icon: ChartIcon,
  },
];

export default function ExpertiseCards() {
  return (
    <section id="expertise" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-20">
      <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_1fr_auto]">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-sky">
            Our expertise <span className="h-px w-14 bg-sky" />
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.4rem]">
            A Unified Advisory Platform for Your Business Needs.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-ink-soft">
            Specialised expertise across finance, legal, regulatory and strategic advisory, delivered through a connected network of
            professionals.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <Link href="/financial-advisory" className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-sky hover:gap-3">
            View All Services <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.07} className="h-full">
            <Link
              href={c.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-sky/50 hover:shadow-[0_24px_50px_-20px_rgba(5,103,196,0.45)]"
            >
              <div className="relative h-40 overflow-hidden bg-night">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-sky">
                  <c.Icon />
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">{c.title}</h3>
                <div className="mt-2 flex flex-1 items-end justify-between gap-3">
                  <p className="text-sm leading-relaxed text-ink-soft">{c.text}</p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-sky text-sky transition group-hover:bg-sky group-hover:text-white">
                    →
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- card icons ---------- */
const ip = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
function CoinsIcon() {
  return (
    <svg {...ip}>
      <ellipse cx="12" cy="6" rx="7" ry="2.5" />
      <path d="M5 6v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 10v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-4M5 14v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-4" />
    </svg>
  );
}
function ScalesIcon() {
  return (
    <svg {...ip}>
      <path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" />
    </svg>
  );
}
function PillarIcon() {
  return (
    <svg {...ip}>
      <path d="M3 9 12 4l9 5M4 9h16M6 10v8M10 10v8M14 10v8M18 10v8M3 20h18" />
    </svg>
  );
}
function HandshakeIcon() {
  return (
    <svg {...ip}>
      <path d="m2 11 4-4 4 2 3-2 4 1 5 3M6 7l-2 8 5 4 2-1M14 18l2 1 4-4-3-5M9 13l3 3M11 11l3 3" />
    </svg>
  );
}
function ChartIcon() {
  return (
    <svg {...ip}>
      <path d="M4 20h16M6 16v-3M10 16v-6M14 16v-4M18 16V7M5 10l5-4 4 3 5-5" />
    </svg>
  );
}
