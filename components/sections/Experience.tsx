"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { experience } from "@/data/experience";
import { theme } from "@/data/theme";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Timeline whose progress line is drawn by GSAP ScrollTrigger as you scroll.
 * GSAP is imported lazily so it never weighs on the initial bundle.
 */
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
          <li key={job.company + job.period} className="relative grid gap-4 pb-16 pl-8 last:pb-0 md:grid-cols-4 md:gap-10 md:pl-0">
            <span
              data-dot
              className="absolute left-[-6px] top-1.5 size-3 rounded-full border-2 border-accent bg-surface shadow-[0_0_12px_rgb(0_255_136/0.6)] md:left-[calc(25%-6px)]"
            />
            <Reveal className="md:pr-10 md:text-right" y={16}>
              <p className="font-mono text-sm text-accent">{job.period}</p>
              {job.location && <p className="mt-1 font-mono text-xs text-dim">{job.location}</p>}
            </Reveal>
            <Reveal className="md:col-span-3 md:pl-6" delay={0.08 + i * 0.02} y={16}>
              <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{job.role}</h3>
              <p className="mt-1 font-mono text-sm text-accent-soft">{job.company}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.summary}</p>
              <ul className="mt-5 space-y-2">
                {job.achievements.map((a) => (
                  <li key={a} className="flex gap-3 text-muted">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                    <span className="leading-relaxed">
                      <Highlight text={a} />
                    </span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {job.stack.map((t) => (
                  <li key={t} className="rounded-md border border-line bg-ink-2/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-accent">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
