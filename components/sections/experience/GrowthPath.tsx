"use client";

import { motion, useReducedMotion } from "framer-motion";
import { personal } from "@/data/personal";

/**
 * Story strip built from the real, dated `personal.journey` entries: a path that draws itself and lights each step.
 * Narrative only; it carries no scores or levels.
 */
export function GrowthPath() {
  const reduced = useReducedMotion();
  const steps = personal.journey;
  return (
    <div className="mb-16 md:mb-20" role="group" aria-label="Career path">
      <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="text-accent">{">"}</span> The path so far
      </p>
      <ol className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: reduced ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-gradient-to-r from-accent via-accent-soft to-iris lg:block"
        />
        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          return (
            <motion.li
              key={s.title}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ delay: reduced ? 0 : i * 0.18, duration: 0.5 }}
              className="relative"
            >
              <span className={`relative block size-[11px] rounded-full border-2 border-accent bg-ink ${last ? "shadow-[0_0_14px_3px_rgb(0_255_136/0.6)]" : ""}`}>
                {last && <span className="absolute inset-[-5px] animate-ping rounded-full border border-accent/50 motion-reduce:hidden" />}
              </span>
              <p className="mt-3 font-mono text-xs text-accent">{s.when}</p>
              <p className="mt-1 text-sm font-medium leading-snug text-fg">{s.title}</p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
