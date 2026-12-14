"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";

type Scene = {
  eyebrow: string;
  title: string;
  text: string;
  color: string;
  image: string;
  badges?: string[];
  caption?: string;
};

const scenes: Scene[] = [
  {
    eyebrow: "01 · The wall",
    title: "Every growing business hits one.",
    text: "Capital runs short. A legal notice lands. An approval file stops moving. Usually all in the same quarter.",
    color: "#f59e0b",
    image: "/brand/story-wall.jpg",
    badges: ["Funding gap", "Legal notice", "Approval stuck"],
  },
  {
    eyebrow: "02 · Finance",
    title: "Capital, structured to fit.",
    text: "We size the need, pick the right lenders and build the proposal a credit committee can approve.",
    color: "var(--finance)",
    image: "/brand/story-finance.jpg",
    caption: "Funding plan · Debt · Working capital · Project",
  },
  {
    eyebrow: "03 · Legal",
    title: "Law on your side of the table.",
    text: "NCLT, IBC, restructuring or a stuck recovery: we map the position and coordinate the right counsel.",
    color: "var(--legal)",
    image: "/brand/story-legal.jpg",
    badges: ["1. Assessment", "2. Documents", "3. Counsel", "4. Resolution"],
  },
  {
    eyebrow: "04 · Liaisoning",
    title: "Files that actually move.",
    text: "Approvals, licences and registrations, prepared properly and followed up until they are done.",
    color: "var(--liaison)",
    image: "/brand/story-liaison.jpg",
    badges: ["File ready", "Submitted", "Queries closed", "Approved"],
  },
  {
    eyebrow: "05 · One brain",
    title: "Three disciplines. One team on rent.",
    text: "Because money, law and approvals affect each other, we work on them together, not in separate silos.",
    color: "var(--sky)",
    image: "/brand/story-brain.jpg",
    badges: ["Finance", "Legal", "Liaisoning"],
  },
];

const N = scenes.length;

export default function StoryScenes() {
  const reduce = useReducedMotion();
  if (reduce) return <StaticStory />;
  return <PinnedStory />;
}

function PinnedStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [index, setIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIndex(Math.min(N - 1, Math.max(0, Math.floor(v * N))));
  });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="story" ref={ref} className="relative" style={{ height: `${N * 100}svh` }} aria-label="How Brain On Rent helps">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-surface">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 content-center items-center gap-4 px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:grid-cols-2 lg:grid-rows-1 lg:gap-12 lg:pt-20">
          {/* Text track */}
          <div className="relative min-h-[200px] min-w-0 sm:min-h-[240px]">
            {scenes.map((s, i) => (
              <SceneText key={i} scene={s} i={i} p={scrollYProgress} />
            ))}
          </div>
          {/* Visual track */}
          <div className="relative mx-auto aspect-square w-full min-w-0 max-w-[min(100%,46svh)] lg:max-w-[min(100%,66svh,560px)]">
            {scenes.map((s, i) => (
              <SceneVisual key={i} scene={s} i={i} p={scrollYProgress} />
            ))}
          </div>
        </div>

        {/* Progress rail */}
        <div className="relative mx-auto mb-6 flex w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
          <span className="font-display text-xs font-semibold tabular-nums text-ink-soft">
            0{index + 1}/0{N}
          </span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-paper-2">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-sky-deep to-sky" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function useSceneProgress(p: MotionValue<number>, i: number) {
  const start = i / N;
  const end = (i + 1) / N;
  return useTransform(p, [start, end], [0, 1], { clamp: true });
}

function SceneText({ scene, i, p }: { scene: Scene; i: number; p: MotionValue<number> }) {
  const local = useSceneProgress(p, i);
  const first = i === 0;
  const last = i === N - 1;
  const opacity = useTransform(local, [0, 0.15, 0.8, 1], [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(local, [0, 0.15, 0.8, 1], [first ? 0 : 40, 0, 0, last ? 0 : -40]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col justify-center">
      <p className="font-display text-xs font-bold uppercase tracking-[0.2em]" style={{ color: scene.color }}>
        {scene.eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{scene.title}</h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">{scene.text}</p>
      {last && (
        <Link href="/contact" className="mt-5 inline-flex w-fit rounded-full bg-gradient-to-b from-sky to-sky-deep px-6 py-3 text-sm font-semibold text-white hover:brightness-110">
          Rent the brain →
        </Link>
      )}
    </motion.div>
  );
}

function SceneVisual({ scene, i, p }: { scene: Scene; i: number; p: MotionValue<number> }) {
  const local = useSceneProgress(p, i);
  const first = i === 0;
  const last = i === N - 1;
  const opacity = useTransform(local, [0, 0.12, 0.85, 1], [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const scale = useTransform(local, [0, 0.12, 0.85, 1], [first ? 1 : 0.9, 1, 1, last ? 1 : 1.06]);
  return (
    <motion.div style={{ opacity, scale }} className="absolute inset-0">
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-line bg-paper shadow-2xl shadow-sky/10">
        <Image
          src={scene.image}
          alt={scene.title}
          fill
          sizes="(max-width: 1024px) 90vw, 560px"
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(3,6,12,0.88) 0%, rgba(3,6,12,0.18) 38%, transparent 65%)" }}
        />
        {(scene.badges || scene.caption) && (
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-center gap-2 sm:inset-x-5 sm:bottom-5">
            {scene.caption && (
              <span className="rounded-full border border-white/15 bg-night/80 px-4 py-1.5 text-xs font-semibold text-ink backdrop-blur">
                {scene.caption}
              </span>
            )}
            {scene.badges?.map((badge) => (
              <span
                key={badge}
                className="flex items-center gap-1.5 rounded-full border border-white/15 bg-night/80 px-3 py-1.5 text-[11px] font-semibold text-ink backdrop-blur sm:text-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: scene.color }} />
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function StaticStory() {
  return (
    <section id="story" className="bg-surface py-20" aria-label="How Brain On Rent helps">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2">
        {scenes.map((s) => (
          <div key={s.eyebrow} className="rounded-3xl border border-line bg-paper p-6">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em]" style={{ color: s.color }}>
              {s.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold">{s.title}</h2>
            <p className="mt-2 text-ink-soft">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
