"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { experience } from "@/data/experience";
import type { Experience as Job } from "@/data/types";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { theme } from "@/data/theme";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";

/** Renders **bold** segments in a bullet as highlighted text. */
function Highlight({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-fg">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

const PREVIEW = 2;

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex gap-3 text-muted">
      <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
      <span className="leading-relaxed">
        <Highlight text={text} />
      </span>
    </li>
  );
}

function ExperienceItem({ job, index }: { job: Job; index: number }) {
  const current = /present/i.test(job.period);
  const [open, setOpen] = useState(false);
  const id = useId();
  const rest = job.achievements.slice(PREVIEW);

  return (
    <li className="relative grid gap-4 pb-14 pl-8 last:pb-0 md:grid-cols-4 md:gap-10 md:pl-0">
      <span
        data-dot
        className={`absolute left-[-6px] top-1.5 size-3 rounded-full border-2 border-accent bg-surface shadow-[0_0_12px_rgb(0_255_136/0.6)] md:left-[calc(25%-6px)] ${current ? "ring-4 ring-accent/15" : ""}`}
      >
        {current && <span className="absolute inset-[-6px] animate-ping rounded-full border border-accent/50" />}
      </span>
      <Reveal className="md:pr-10 md:text-right" y={16}>
        <p className="font-mono text-sm text-accent">{job.period}</p>
        {job.location && <p className="mt-1 font-mono text-xs text-dim">{job.location}</p>}
        {current && (
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" /> Current role
          </span>
        )}
      </Reveal>
      <Reveal className="md:col-span-3 md:pl-6" delay={0.08 + index * 0.02} y={16}>
        <SpotlightCard
          data-beam={current ? "always" : undefined}
          className={`beam glow-hover group rounded-xl border bg-surface/60 p-6 md:p-7 ${current ? "border-accent/30" : "border-line"}`}
        >
          <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-3xl">{job.role}</h3>
          <p className="mt-1 font-mono text-sm text-accent-soft">{job.company}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.summary}</p>
          <ul className="mt-5 space-y-2">
            {job.achievements.slice(0, PREVIEW).map((a) => (
              <Bullet key={a} text={a} />
            ))}
          </ul>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                id={id}
                key="more"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2 overflow-hidden pt-2"
              >
                {rest.map((a) => (
                  <Bullet key={a} text={a} />
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
          {rest.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen((o) => !o)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              {open ? "Show less" : `+${rest.length} more responsibilities`}
              <ChevronDown className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </button>
          )}
          <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-5">
            {job.stack.map((t) => (
              <li
                key={t}
                className="rounded-md border border-line bg-ink-2/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                {t}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>
    </li>
  );
}

/**
 * Timeline whose progress line is drawn by GSAP ScrollTrigger as you scroll.
 * GSAP is imported lazily so it never weighs on the initial bundle.
 */
export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!listRef.current || !lineRef.current) return;
    if (reduced) {
      lineRef.current.style.transform = "scaleY(1)";
      return;
    }
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !listRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: listRef.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-dot]").forEach((dot) => {
          gsap.fromTo(
            dot,
            { scale: 0.4, backgroundColor: theme.surface },
            {
              scale: 1,
              backgroundColor: theme.accent,
              duration: 0.4,
              scrollTrigger: { trigger: dot, start: "top 65%", toggleActions: "play none none reverse" },
            },
          );
        });
      }, listRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduced]);

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-28 md:px-6 md:py-36">
      <SectionHeading
        index="05"
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve been <Accent>shipping.</Accent>
          </>
        }
      />

      <ol ref={listRef} className="relative ml-2 md:ml-0">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-[calc(25%-0.5px)]" />
        <div
          ref={lineRef}
          className="absolute bottom-0 left-0 top-0 w-px origin-top scale-y-0 bg-gradient-to-b from-accent via-accent-soft to-iris md:left-[calc(25%-0.5px)]"
        />
        {experience.map((job, i) => (
          <ExperienceItem key={job.company + job.period} job={job} index={i} />
        ))}
      </ol>
    </section>
  );
}
