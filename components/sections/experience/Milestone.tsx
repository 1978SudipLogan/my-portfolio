"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId } from "react";
import { projects } from "@/data/projects";
import type { Experience as Job } from "@/data/types";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Highlight } from "./Highlight";

type Props = {
  job: Job;
  index: number;
  active: boolean;
  /** Reached by the scroll position: the node is lit. */
  lit: boolean;
  open: boolean;
  onToggle: () => void;
  /** Called after the expand/collapse animation so scroll triggers can re-measure. */
  onLayout: () => void;
  registerRef: (el: HTMLLIElement | null) => void;
};

/** One career milestone: dated rail on the left (desktop), glass card with an expandable panel on the right. */
export function Milestone({ job, index, active, lit, open, onToggle, onLayout, registerRef }: Props) {
  const current = /present/i.test(job.period);
  const panelId = useId();
  const reduced = useReducedMotion();
  const linked = (job.projectSlugs ?? []).flatMap((slug) => projects.filter((p) => p.slug === slug));

  return (
    <li ref={registerRef} data-index={index} className="relative grid gap-4 pb-14 pl-8 last:pb-0 md:grid-cols-4 md:gap-10 md:pl-0">
      <span
        aria-hidden="true"
        className={`absolute left-[-6px] top-1.5 size-3 rounded-full border-2 transition-[background-color,border-color,box-shadow,transform] duration-500 md:left-[calc(25%-6px)] ${
          lit ? "border-accent bg-accent" : "border-line-strong bg-surface"
        } ${active ? "scale-125 shadow-[0_0_18px_4px_rgb(0_255_136/0.55)]" : lit ? "shadow-[0_0_10px_rgb(0_255_136/0.5)]" : ""}`}
      >
        {current && <span className="absolute inset-[-6px] animate-ping rounded-full border border-accent/50 motion-reduce:hidden" />}
      </span>

      <Reveal className="md:pr-10 md:text-right" y={16}>
        <p className={`font-mono text-sm transition-colors duration-500 ${active ? "text-accent" : "text-accent/70"}`}>{job.period}</p>
        {job.location && <p className="mt-1 font-mono text-xs text-dim">{job.location}</p>}
        {current && (
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" /> Current role
          </span>
        )}
      </Reveal>

      <Reveal className="md:col-span-3 md:pl-6" delay={0.08} y={16}>
        <SpotlightCard
          data-beam={active || current ? "always" : undefined}
          className={`beam glow-hover group rounded-xl border bg-surface/60 backdrop-blur-sm transition-[border-color,box-shadow] duration-500 ${
            active ? "border-accent/50 shadow-[0_0_40px_-18px_rgb(0_255_136/0.55)]" : "border-line"
          }`}
        >
          <button
            type="button"
            data-milestone-trigger
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className="flex w-full items-start gap-4 rounded-xl p-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent/60 md:p-7"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                {job.role}
              </span>
              <span className="mt-1 block font-mono text-sm text-accent-soft">{job.company}</span>
              <span className="mt-4 block max-w-2xl leading-relaxed text-muted">{job.summary}</span>
            </span>
            <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-md border border-line text-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
              <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
              <span className="sr-only">{open ? "Collapse details" : "Expand details"}</span>
            </span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                key="panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                onAnimationComplete={onLayout}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 md:px-7 md:pb-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Responsibilities &amp; achievements</p>
                  <ul className="mt-3 space-y-2">
                    {job.achievements.map((a, i) => (
                      <motion.li
                        key={a}
                        initial={reduced ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: reduced ? 0 : 0.08 + i * 0.06, duration: 0.4 }}
                        className="flex gap-3 text-muted"
                      >
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                        <span className="leading-relaxed">
                          <Highlight text={a} />
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                  {linked.length > 0 && (
                    <div className="mt-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Related projects</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {linked.map((p) => (
                          <li key={p.slug}>
                            <a href="#work" className="inline-block rounded-md border border-line px-2.5 py-1 font-mono text-xs text-fg/85 transition-colors hover:border-accent/60 hover:text-accent">
                              {p.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <ul className="flex flex-wrap gap-1.5 border-t border-line px-6 py-5 md:px-7">
            {(open ? job.stack : job.stack.slice(0, 5)).map((t, i) => (
              <motion.li
                key={t}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduced ? 0 : i * 0.03, duration: 0.35 }}
                className="rounded-md border border-line bg-ink-2/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                {t}
              </motion.li>
            ))}
            {!open && job.stack.length > 5 && <li className="px-1.5 py-1 font-mono text-[11px] text-dim">+{job.stack.length - 5} more</li>}
          </ul>
        </SpotlightCard>
      </Reveal>
    </li>
  );
}
