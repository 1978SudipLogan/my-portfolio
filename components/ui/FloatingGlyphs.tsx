"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

type Glyph = { text: string; left: string; top: string; speed: number; size: string; dur: number };

const DEFAULT: Glyph[] = [
  { text: "</>", left: "4%", top: "8%", speed: 120, size: "text-3xl", dur: 13 },
  { text: "{ }", left: "92%", top: "14%", speed: -90, size: "text-2xl", dur: 11 },
  { text: "=>", left: "88%", top: "58%", speed: 150, size: "text-xl", dur: 14 },
  { text: "&&", left: "2%", top: "62%", speed: -110, size: "text-xl", dur: 12 },
  { text: "fn()", left: "48%", top: "94%", speed: 80, size: "text-lg", dur: 15 },
];

function G({ g, progress, i }: { g: Glyph; progress: MotionValue<number>; i: number }) {
  const y = useTransform(progress, [0, 1], [g.speed, -g.speed]);
  return (
    <motion.span style={{ left: g.left, top: g.top, y }} className={`absolute font-mono ${g.size} text-accent/[0.13]`}>
      <span className="animate-drift block" style={{ ["--drift-duration" as string]: `${g.dur}s`, ["--drift-delay" as string]: `${-i * 2}s` }}>
        {g.text}
      </span>
    </motion.span>
  );
}

/** Faint code glyphs that drift and parallax with scroll behind a section. Decorative, desktop only. */
export function FloatingGlyphs({ glyphs = DEFAULT }: { glyphs?: Glyph[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden select-none overflow-hidden md:block">
      {glyphs.map((g, i) => (
        <G key={g.text} g={g} progress={scrollYProgress} i={i} />
      ))}
    </div>
  );
}
