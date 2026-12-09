"use client";

import { useEffect, useRef, useState } from "react";
import { storyCta, storyScenes } from "@/data/story";
import { projects } from "@/data/projects";
import { techNodes } from "@/data/techDetails";
import { StoryVisual } from "@/components/three/Scenes";
import type { StoryState } from "@/components/three/StoryScene";

const SCENES = storyScenes.length;

/**
 * Desktop story: the section is pinned and ONE GSAP timeline, scrubbed by scroll, drives both the 3D scene
 * (through the `state.t` ref the scene reads every frame) and the text layers. Nothing is triggered independently.
 */
export function PinnedStory() {
  const pinRef = useRef<HTMLElement>(null);
  // One mutable object: GSAP tweens `t`, the 3D scene reads it each frame.
  const [state] = useState<StoryState>(() => ({ t: 0 }));

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !pinRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: `+=${SCENES * 90}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Master clock: scene i occupies [i, i+1] on a SCENES-long timeline.
        tl.to(state, { t: 1, duration: SCENES }, 0);
        tl.fromTo("[data-progress]", { scaleY: 0 }, { scaleY: 1, duration: SCENES }, 0);

        storyScenes.forEach((_, i) => {
          const sel = `[data-scene="${i}"]`;
          const lines = `${sel} [data-line]`;
          // Scene 0 is visible from the start; later scenes reveal at their beat.
          if (i > 0) {
            tl.set(sel, { autoAlpha: 1 }, i + 0.08);
            tl.fromTo(lines, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, stagger: 0.1, ease: "power3.out" }, i + 0.08);
          }
          if (i < SCENES - 1) {
            tl.to(lines, { yPercent: -60, opacity: 0, duration: 0.2, stagger: 0.04, ease: "power2.in" }, i + 0.74);
            tl.set(sel, { autoAlpha: 0 }, i + 0.97);
          }
        });
        tl.fromTo("[data-cta]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power3.out" }, SCENES - 0.7);
        tl.to("[data-hint]", { autoAlpha: 0, duration: 0.1 }, 0.1);
      }, pin);

      // Re-measure once fonts have settled so pin distances are exact.
      void document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
    })();

    return () => {
      cancelled = true;
      ctx?.revert(); // kills the timeline and its ScrollTrigger, and unpins
    };
  }, [state]);

  return (
    <section ref={pinRef} aria-label="My story" className="relative h-svh overflow-hidden bg-ink">
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40" />
      <StoryVisual
        state={state}
        techLabels={techNodes.map((n) => n.label)}
        projectTitles={projects.map((p) => p.title)}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

      {storyScenes.map((s, i) => (
        <div
          key={s.id}
          data-scene={i}
          className={`pointer-events-none absolute inset-x-0 bottom-[12%] px-6 text-center ${i > 0 ? "invisible" : ""}`}
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent/80">{s.label}</p>
          <p className="mx-auto mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
            {s.lines.map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.12em]">
                <span data-line className="block">
                  {l}
                </span>
              </span>
            ))}
          </p>
          {i === SCENES - 1 && (
            <a
              data-cta
              href={storyCta.href}
              className="pointer-events-auto invisible mt-8 inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-ink shadow-[0_0_30px_-8px_rgb(0_255_136/0.8)] transition-colors hover:bg-accent-soft"
            >
              {storyCta.label}
            </a>
          )}
        </div>
      ))}

      <div aria-hidden="true" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.25em] text-dim md:block" data-hint>
        scroll
      </div>
      <div aria-hidden="true" className="absolute right-6 top-1/2 h-40 w-px -translate-y-1/2 bg-line">
        <div data-progress className="h-full w-full origin-top scale-y-0 bg-accent shadow-[0_0_10px_rgb(0_255_136/0.7)]" />
      </div>
    </section>
  );
}
