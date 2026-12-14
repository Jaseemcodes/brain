"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  color = "var(--sky)",
  crumbs = [],
}: {
  eyebrow: string;
  title: string;
  intro: string;
  color?: string;
  crumbs?: { label: string; href: string }[];
}) {
  return (
    <section className="bright-field relative -mt-16 overflow-hidden pt-16 sm:-mt-20 sm:pt-20">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-14 pt-10 sm:px-6 md:grid-cols-[1.4fr_1fr] md:pb-20 md:pt-16">
        <div>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap gap-1 text-xs text-ink-soft">
              <Link href="/" className="hover:text-sky">
                Home
              </Link>
              {crumbs.map((c) => (
                <span key={c.href}>
                  <span className="mx-1">/</span>
                  <Link href={c.href} className="hover:text-sky">
                    {c.label}
                  </Link>
                </span>
              ))}
            </nav>
          )}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="font-display text-xs font-bold uppercase tracking-[0.2em]"
            style={{ color }}
          >
            {eyebrow}
          </motion.p>
          <h1 className="mt-3 overflow-hidden font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            <motion.span className="block" initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}>
              {title}
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            {intro}
          </motion.p>
        </div>
        <motion.div
          aria-hidden
          initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          className="relative mx-auto hidden aspect-square w-full max-w-[300px] md:block"
        >
          <div className="spin-slower absolute inset-0 rounded-full border border-dashed" style={{ borderColor: color, opacity: 0.35 }} />
          <div className="spin-slow absolute inset-[10%]">
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: color, boxShadow: `0 0 14px 4px ${color}` }} />
          </div>
          <div className="absolute inset-[20%] rounded-full bg-night shadow-[0_30px_70px_-20px_rgba(5,103,196,0.7)]">
            <Image src="/brand/emblem.png" alt="" width={332} height={332} className="h-full w-full rounded-full object-contain p-[6%]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 ${className}`}>{children}</section>;
}

export function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-sky">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-ink-soft sm:text-lg">{text}</p>}
    </Reveal>
  );
}

export function CtaBand({ title = "Have a situation that needs a sharper brain?", text = "Tell us what is going on. We will tell you honestly whether and how we can help." }: { title?: string; text?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-sky/20 bg-night px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky/30 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-legal/25 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
              <p className="mt-3 text-white/70">{text}</p>
            </div>
            <Link href="/contact" className="w-fit rounded-full bg-sky px-7 py-4 font-semibold text-night transition hover:brightness-110">
              Book a consultation
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
