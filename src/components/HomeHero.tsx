"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PillarKey } from "@/lib/site";
import BrainNavigator from "./BrainNavigator";

const EASE = [0.22, 1, 0.36, 1] as const;
const ORDER: PillarKey[] = ["finance", "legal", "liaison"];

const highlights = [
  { title: "Integrated Expertise", text: "Finance · Legal · Liaisoning · Strategy", icon: NetworkIcon },
  { title: "Execution Focus", text: "From strategy to outcome", icon: TargetIcon },
  { title: "Confidential & Trusted", text: "Discreet, professional engagement", icon: ShieldIcon },
  { title: "Pan-India Coverage", text: "A nationwide advisory network", icon: PinIcon },
];

export default function HomeHero() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<PillarKey>("finance");
  const pausedUntil = useRef(0);

  // Start the hero entrance once the intro film is out of the way.
  useEffect(() => {
    const seen = document.documentElement.dataset.intro === "seen";
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(r);
    }
    const go = () => setReady(true);
    window.addEventListener("bor:intro-done", go);
    const fallback = window.setTimeout(go, 4200);
    return () => {
      window.removeEventListener("bor:intro-done", go);
      window.clearTimeout(fallback);
    };
  }, []);

  // While the tabs are out, the highlighted one keeps rotating like a looping clip.
  useEffect(() => {
    if (!ready || reduce) return;
    const id = window.setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setActive((a) => ORDER[(ORDER.indexOf(a) + 1) % ORDER.length]);
    }, 2600);
    return () => window.clearInterval(id);
  }, [ready, reduce]);

  const pick = useCallback((k: PillarKey) => {
    pausedUntil.current = Date.now() + 7000;
    setActive(k);
  }, []);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { delay, duration: 0.7, ease: EASE },
  });

  return (
    <section className="bright-field relative -mt-16 overflow-hidden pt-16 sm:-mt-20 sm:pt-20">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-4 sm:px-6 sm:pt-8 lg:gap-10 lg:grid-cols-[1.15fr_1fr] lg:pb-16 lg:pt-14">
        {/* Text: below the brain on mobile, left column on desktop */}
        <div className="order-2 lg:order-1">
          <motion.p {...fade(0)} className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-ink sm:text-xs">
            Integrated corporate advisory
            <span className="h-px w-16 bg-sky" />
          </motion.p>
          <h1 className="mt-6 font-display text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-6xl lg:whitespace-nowrap lg:text-[2.9rem] xl:text-[3.5rem]">
            {["Complex Challenges.", "Intelligent Solutions."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? "bg-gradient-to-r from-sky to-[#8fd8ff] bg-clip-text text-transparent" : ""}`}
                  initial={{ y: "105%" }}
                  animate={ready ? { y: "0%" } : {}}
                  transition={{ delay: 0.1 + i * 0.14, duration: 0.85, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...fade(0.45)} className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Financial advisory, legal expertise and corporate liaisoning, connected through one integrated advisory network.
          </motion.p>
          <motion.div {...fade(0.6)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#expertise"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-sky to-sky-deep px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(5,103,196,0.8)] transition hover:brightness-110"
            >
              Explore Our Expertise <span aria-hidden>→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-surface/5 px-7 py-4 text-sm font-semibold transition hover:border-sky hover:text-sky"
            >
              <ChatIcon /> Discuss Your Requirement
            </Link>
          </motion.div>
        </div>

        {/* Brain stage: opens the hero on mobile, right column on desktop */}
        <div className="order-1 lg:order-2">
          <BrainNavigator ready={ready} active={active} onPick={pick} />
        </div>
      </div>

      {/* Highlights strip */}
      <div className="relative border-y border-line bg-surface/80 backdrop-blur">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-y-5 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <motion.li
              key={h.title}
              {...fade(0.75 + i * 0.08)}
              className={`flex items-center gap-4 lg:px-6 ${i > 0 ? "lg:border-l lg:border-line" : "lg:pl-0"}`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-sky">
                <h.icon />
              </span>
              <span>
                <span className="block font-display text-[15px] font-semibold">{h.title}</span>
                <span className="block text-[13px] text-ink-soft">{h.text}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- small line icons ---------- */
const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
function NetworkIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="18" r="2.2" />
      <circle cx="19" cy="18" r="2.2" />
      <path d="M11 7 6 16M13 7l5 9M7.2 18h9.6" />
    </svg>
  );
}
function TargetIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
      <path d="m15 9 5-5M17 4h3v3" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg {...iconProps} width={18} height={18}>
      <path d="M4 18.5 5.2 15A7.5 7.5 0 1 1 8.5 18z" />
    </svg>
  );
}
