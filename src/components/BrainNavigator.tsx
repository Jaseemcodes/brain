"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { pillars, type PillarKey } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const ORDER: PillarKey[] = ["finance", "legal", "liaison"];

// Where each tab lands once it slides out of the brain (% of the stage).
const TAB_POS: Record<PillarKey, { x: number; y: number }> = {
  finance: { x: 17, y: 12 },
  legal: { x: 83, y: 12 },
  liaison: { x: 50, y: 91 },
};
// Centre of the brain inside the stage (lines start here).
const CENTER = { x: 50, y: 37 };

/**
 * Dark "stage" holding the client's brain artwork. Hovering (or tapping) the brain
 * slides three service tabs out of it; they tuck back in when the pointer leaves.
 */
export default function BrainNavigator({
  ready,
  active,
  onPick,
}: {
  ready: boolean;
  active: PillarKey;
  onPick: (k: PillarKey) => void;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef<string>("mouse");

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 350);
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ delay: 0.15, duration: 1, ease: EASE }}
        className="relative w-full select-none overflow-hidden rounded-[2rem]"
        onMouseLeave={closeSoon}
        onMouseEnter={() => open && openNow()}
      >
        {/* Lines that grow with the tabs */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-10 h-full w-full" aria-hidden>
          {ORDER.map((k, i) => {
            const n = TAB_POS[k];
            const p = pillars.find((x) => x.key === k)!;
            const on = open && active === k;
            return (
              <motion.path
                key={k}
                d={`M${CENTER.x} ${CENTER.y} L${n.x} ${n.y}`}
                fill="none"
                stroke={p.color}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ pathLength: open ? 1 : 0, opacity: open ? 1 : 0, strokeWidth: on ? 3 : 1.5 }}
                transition={{ duration: 0.5, ease: EASE, delay: open ? i * 0.06 : 0 }}
              />
            );
          })}
        </svg>

        {/* The brain: hover (or tap) to release the tabs */}
        <button
          type="button"
          aria-label={open ? "Hide services" : "Show services"}
          aria-expanded={open}
          onPointerDown={(e) => (lastPointer.current = e.pointerType)}
          onPointerEnter={(e) => e.pointerType === "mouse" && openNow()}
          onFocus={openNow}
          onClick={() => (lastPointer.current === "mouse" ? openNow() : setOpen((v) => !v))}
          className="relative block w-full overflow-hidden rounded-[2rem] outline-none focus-visible:ring-4 focus-visible:ring-sky/50"
        >
          <motion.span
            className="block"
            animate={open ? { scale: 1.04 } : { scale: [1, 1.015, 1] }}
            transition={open ? { duration: 0.4, ease: EASE } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/brand/brain.jpg"
              alt="Brain On Rent brain"
              width={1024}
              height={682}
              priority
              sizes="(max-width: 640px) 100vw, 560px"
              className="block h-auto w-full"
            />
          </motion.span>
        </button>

        {/* Tabs: tucked inside the brain until it is hovered */}
        {ORDER.map((k, i) => {
          const p = pillars.find((x) => x.key === k)!;
          const n = TAB_POS[k];
          const on = active === k;
          return (
            <motion.div
              key={k}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              initial={false}
              animate={
                open
                  ? { left: `${n.x}%`, top: `${n.y}%`, opacity: 1, scale: 1 }
                  : { left: `${CENTER.x}%`, top: `${CENTER.y}%`, opacity: 0, scale: 0.4 }
              }
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: open ? i * 0.07 : 0 }}
              style={{ pointerEvents: open ? "auto" : "none" }}
            >
              <Link
                href={p.href}
                tabIndex={open ? 0 : -1}
                onMouseEnter={() => onPick(k)}
                onFocus={() => {
                  openNow();
                  onPick(k);
                }}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 font-display text-[11px] font-bold uppercase tracking-[0.16em] shadow-lg transition-colors duration-300 sm:px-5 sm:py-3 sm:text-xs"
                style={{
                  background: on ? p.color : "rgba(8,16,28,0.88)",
                  color: on ? "white" : "var(--ink)",
                  borderColor: on ? p.color : "rgba(255,255,255,0.28)",
                  boxShadow: on ? `0 0 28px -2px ${p.color}` : undefined,
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: on ? "white" : p.color }} />
                {p.label}
              </Link>
            </motion.div>
          );
        })}

        <p className="pointer-events-none absolute inset-x-0 bottom-3 z-10 text-center text-[11px] font-medium text-white/60">
          <span className="hidden sm:inline">{open ? "" : "Hover the brain to see our services"}</span>
          <span className="sm:hidden">{open ? "" : "Tap the brain to see our services"}</span>
        </p>
      </motion.div>
    </div>
  );
}
