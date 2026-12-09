"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { experience } from "@/data/experience";
import { Milestone } from "./Milestone";

const keyOf = (i: number) => `${experience[i].company}|${experience[i].period}`;

/**
 * Data-driven career timeline. GSAP ScrollTrigger scrubs the progress line (lazy-loaded, reverted on cleanup);
 * the active milestone is the one crossing the middle of the viewport (IntersectionObserver, no per-frame state).
 */
export function CareerTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const refresh = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<string | null>(() => {
    const i = experience.findIndex((j) => /present/i.test(j.period));
    return keyOf(i >= 0 ? i : 0);
  });

  useEffect(() => {
    const line = lineRef.current;
    if (!listRef.current || !line) return;
    if (reduced) {
      line.style.transform = "scaleY(1)";
      return;
    }
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !listRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      refresh.current = () => ScrollTrigger.refresh();
      ctx = gsap.context(() => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: listRef.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
        );
      }, listRef);
    })();
    return () => {
      cancelled = true;
      refresh.current = () => {};
      ctx?.revert();
    };
  }, [reduced]);

  // Active milestone = the one whose box crosses the viewport's middle band.
  useEffect(() => {
    const els = items.current.filter((el): el is HTMLLIElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const onLayout = useCallback(() => refresh.current(), []);

  // Roving keyboard navigation between milestone buttons; Tab/Enter/Space keep their native behaviour.
  const onKeyDown = (e: KeyboardEvent<HTMLOListElement>) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const triggers = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("[data-milestone-trigger]") ?? []);
    const i = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? triggers.length - 1 : e.key === "ArrowDown" ? Math.min(i + 1, triggers.length - 1) : Math.max(i - 1, 0);
    triggers[next].focus();
  };

  return (
    <ol ref={listRef} onKeyDown={onKeyDown} className="relative ml-2 md:ml-0">
      <div className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-[calc(25%-0.5px)]" />
      <div
        ref={lineRef}
        className="absolute bottom-0 left-0 top-0 w-px origin-top scale-y-0 bg-gradient-to-b from-accent via-accent-soft to-iris shadow-[0_0_10px_rgb(0_255_136/0.6)] md:left-[calc(25%-0.5px)]"
      />
      {experience.map((job, i) => (
        <Milestone
          key={keyOf(i)}
          job={job}
          index={i}
          active={active === i}
          lit={i <= active}
          open={open === keyOf(i)}
          onToggle={() => setOpen((o) => (o === keyOf(i) ? null : keyOf(i)))}
          onLayout={onLayout}
          registerRef={(el) => {
            items.current[i] = el;
          }}
        />
      ))}
    </ol>
  );
}
