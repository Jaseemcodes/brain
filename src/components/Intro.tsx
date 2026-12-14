"use client";

import Image from "next/image";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
const MIN_MS = 3000; // the logo film always plays in full
const MAX_MS = 5500; // never block the visitor longer than this

/**
 * Preloader shown before the site appears (first visit per tab):
 * the B emblem powers up inside a drawing orbit, hands over to the full logo,
 * a loading bar counts to 100 and the curtain lifts once the page has loaded.
 * Skipped entirely for reduced-motion users (see globals.css).
 */
export default function Intro() {
  const [show, setShow] = useState(true);
  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => `${Math.round(v)}%`);
  const barWidth = useTransform(progress, (v) => `${v}%`);

  useEffect(() => {
    const seen = document.documentElement.dataset.intro === "seen";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      const r = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(r);
    }
    document.documentElement.style.overflow = "hidden";

    // Bar runs to 90% on its own and completes when the page has loaded.
    const run = animate(progress, 90, { duration: MIN_MS / 1000 - 0.4, ease: "easeOut" });
    const started = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      run.stop();
      animate(progress, 100, { duration: 0.35, ease: "easeOut" }).then(() => setShow(false));
    };
    const onLoaded = () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - started));
      window.setTimeout(finish, wait);
    };
    if (document.readyState === "complete") onLoaded();
    else window.addEventListener("load", onLoaded, { once: true });
    const cap = window.setTimeout(finish, MAX_MS);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShow(false);
    window.addEventListener("keydown", onKey);
    return () => {
      run.stop();
      window.clearTimeout(cap);
      window.removeEventListener("load", onLoaded);
      window.removeEventListener("keydown", onKey);
    };
  }, [progress]);

  useEffect(() => {
    if (show) return;
    document.documentElement.style.overflow = "";
    try {
      sessionStorage.setItem("bor-intro", "1");
    } catch {}
    window.dispatchEvent(new Event("bor:intro-done"));
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="intro-overlay"
          key="intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-night px-6"
          exit={{ clipPath: "circle(0% at 50% 45%)", transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] } }}
          initial={{ clipPath: "circle(150% at 50% 45%)" }}
          animate={{ clipPath: "circle(150% at 50% 45%)" }}
          role="presentation"
        >
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute left-1/2 top-[45%] h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/20 blur-3xl" />

          <div className="relative flex h-[220px] w-full max-w-[640px] items-center justify-center sm:h-[260px]">
            {/* Act 1: the B emblem powers up inside an orbit */}
            <motion.div
              className="absolute flex items-center justify-center"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0, scale: 0.55, y: -10 }}
              transition={{ delay: 1.35, duration: 0.55, ease: EASE }}
            >
              <svg viewBox="0 0 240 240" className="absolute h-[230px] w-[230px] sm:h-[260px] sm:w-[260px]" aria-hidden>
                <motion.circle
                  cx="120"
                  cy="120"
                  r="108"
                  fill="none"
                  stroke="#1aa3ff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1, rotate: 270 }}
                  transition={{ duration: 1.3, ease: EASE }}
                  style={{ transformOrigin: "120px 120px" }}
                />
                <motion.circle
                  cx="120"
                  cy="120"
                  r="94"
                  fill="none"
                  stroke="#1aa3ff"
                  strokeOpacity="0.35"
                  strokeDasharray="3 7"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, rotate: -60 }}
                  transition={{ duration: 1.3, ease: "easeOut" }}
                  style={{ transformOrigin: "120px 120px" }}
                />
              </svg>
              <motion.div
                initial={{ scale: 0.3, opacity: 0, filter: "brightness(3)" }}
                animate={{ scale: 1, opacity: 1, filter: "brightness(1)" }}
                transition={{ delay: 0.15, type: "spring", stiffness: 140, damping: 14 }}
              >
                <Image src="/brand/emblem-alpha.png" alt="" width={332} height={332} priority className="h-[160px] w-[160px] sm:h-[180px] sm:w-[180px]" />
              </motion.div>
            </motion.div>

            {/* Act 2: the full logo wipes in */}
            <motion.div
              className="relative w-full overflow-hidden"
              initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
              animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.9, ease: EASE }}
            >
              <Image src="/brand/logo-wide-alpha.png" alt="Brain On Rent" width={1145} height={271} priority className="h-auto w-full" />
              <motion.span
                aria-hidden
                className="absolute inset-y-0 w-1/5 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-150%" }}
                animate={{ x: "600%" }}
                transition={{ delay: 2.2, duration: 1, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          {/* Loading bar */}
          <div className="relative mt-6 w-full max-w-[320px]">
            <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-sky-deep via-sky to-[#8fd8ff]" style={{ width: barWidth }} />
            </div>
            <div className="mt-3 flex justify-between text-[11px] font-medium uppercase tracking-[0.3em] text-ink-soft">
              <span>Financial · Legal · Liaisoning</span>
              <motion.span className="tabular-nums text-sky">{pct}</motion.span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShow(false)}
            className="absolute bottom-6 right-6 rounded-full border border-line bg-surface/80 px-4 py-2 text-xs font-medium text-ink-soft backdrop-blur"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
