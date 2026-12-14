"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

// Figures supplied by the client.
const stats = [
  { value: 30, suffix: "+", label: "Years of Experience", note: "Combined advisory experience" },
  { value: 1000, suffix: "+", label: "Clients Served", note: "Businesses that trusted us" },
  { value: 3000, suffix: "+", label: "Legal Cases Solved", note: "Across disputes and corporate matters" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TrustStats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <section aria-label="Brain On Rent in numbers" className="relative overflow-hidden border-b border-line bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(26,163,255,0.14),transparent_70%)]" />
      <div ref={ref} className="relative mx-auto grid max-w-7xl gap-px px-4 py-10 sm:px-6 md:grid-cols-3 md:py-14">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.7, ease: EASE }}
            className={`group relative flex flex-col items-center px-6 py-6 text-center md:py-2 ${
              i > 0 ? "border-t border-line md:border-l md:border-t-0" : ""
            }`}
          >
            <Counter to={s.value} suffix={s.suffix} start={inView} delay={0.2 + i * 0.15} />
            <motion.span
              aria-hidden
              className="mt-3 h-[2px] w-12 origin-left rounded-full bg-gradient-to-r from-sky to-transparent"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.8, ease: EASE }}
            />
            <p className="mt-3 font-display text-base font-semibold uppercase tracking-[0.18em] text-ink">{s.label}</p>
            <p className="mt-1 text-sm text-ink-soft">{s.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Counter({ to, suffix, start, delay }: { to: number; suffix: string; start: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString("en-IN"));

  useEffect(() => {
    if (!start) return;
    if (reduce) {
      mv.set(to);
      return;
    }
    const c = animate(mv, to, { delay, duration: 2.2, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [start, reduce, to, delay, mv]);

  return (
    <p className="font-display text-5xl font-bold tracking-tight sm:text-6xl" aria-label={`${to.toLocaleString("en-IN")}${suffix}`}>
      <motion.span className="tabular-nums bg-gradient-to-b from-white to-[#8fd8ff] bg-clip-text text-transparent">{text}</motion.span>
      <span className="text-sky">{suffix}</span>
    </p>
  );
}
