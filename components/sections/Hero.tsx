"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { personal } from "@/data/personal";
import { activeSocials } from "@/data/socials";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { HeroVisual } from "@/components/three/Scenes";
import { Magnetic } from "@/components/ui/Magnetic";
import { MatrixRain } from "@/components/ui/MatrixRain";
import { Cursor } from "@/components/ui/SectionHeading";

const ease = [0.16, 1, 0.3, 1] as const;

function SplitWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, delay: delay + i * 0.08, ease }}
          >
            {word}
            {" "}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-12%"]);

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Atmosphere */}
      <div className="hairline-grid pointer-events-none absolute inset-0 -z-20" />
      <MatrixRain className="pointer-events-none absolute inset-0 -z-20 hidden size-full opacity-[0.16] [mask-image:linear-gradient(to_right,transparent_5%,black_55%),linear-gradient(to_bottom,black_60%,transparent)] [mask-composite:intersect] md:block" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] -z-20 size-[640px] rounded-full bg-accent/[0.09] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] -z-20 size-[520px] rounded-full bg-iris/[0.07] blur-[140px]" />
      {/* Slow scan sweep (decorative, desktop only) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-40 animate-scan bg-gradient-to-b from-transparent via-accent/[0.035] to-transparent md:block" />

      {/* 3D */}
      <motion.div
        style={{ y: visualY, opacity: visualOpacity }}
        className="absolute inset-x-0 top-[2%] -z-10 h-[34svh] min-[400px]:h-[40svh] md:inset-y-0 md:left-[38%] md:right-[-6%] md:top-0 md:h-auto"
      >
        <HeroVisual />
      </motion.div>
      {/* Mobile: soften the scene behind the copy so the headline stays legible */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[65%] bg-gradient-to-t from-ink via-ink/85 to-transparent md:hidden" />

      <motion.div
        style={{ y: textY }}
        className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-32 pt-28 md:justify-center md:px-6 md:pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-7 flex flex-wrap items-center gap-3"
        >
          {personal.available && (
            <span className="inline-flex items-center gap-2 rounded-md border border-accent/25 bg-accent/[0.06] px-3.5 py-1.5 font-mono text-xs text-fg/90 backdrop-blur">
              <span className="size-2 animate-pulse-dot rounded-full bg-mint" />
              {personal.availability}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <MapPin className="size-3.5" /> {personal.location}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-accent"
        >
          <span aria-hidden="true" className="mr-2 text-dim">
            {"$"}
          </span>
          {personal.name} — {personal.role}
        </motion.p>

        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,7.2vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          <SplitWords text={personal.headline} delay={0.25} />
          <br />
          <SplitWords
            text={personal.headlineAccent}
            delay={0.5}
            className="text-gradient"
          />
          <Cursor className="ml-1 h-[0.75em] w-[0.42em] translate-y-[-0.06em]" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-muted text-pretty"
        >
          {personal.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_0_28px_-8px_rgb(0_255_136/0.6)] transition-all hover:bg-accent-soft hover:shadow-[0_0_36px_-6px_rgb(0_255_136/0.75)]"
            >
              Explore My Work
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-accent/[0.03] px-6 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:border-accent/60 hover:text-accent"
            >
              Let&apos;s Work Together
            </a>
          </Magnetic>
          {activeSocials.length > 0 && (
            <span className="ml-1 flex items-center gap-1 border-l border-line pl-3">
              {activeSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-md text-muted transition-colors hover:bg-accent/10 hover:text-accent"
                >
                  <BrandIcon icon={s.icon} className="size-[18px]" />
                </a>
              ))}
            </span>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-12 hidden flex-col gap-3 border-t border-line pt-6 sm:flex lg:flex-row lg:items-center lg:gap-5"
        >
          <p className="shrink-0 text-sm text-muted">
            Currently <span className="text-fg">{personal.current.role}</span> @{" "}
            <span className="text-fg">{personal.current.company}</span>
          </p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Core stack">
            {personal.heroStack.map((t) => (
              <li
                key={t}
                className="rounded-md border border-line bg-ink-2/70 px-3 py-1 font-mono text-[11px] text-fg/75 transition-colors hover:border-accent/50 hover:text-accent"
              >
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 right-6 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted hover:text-fg md:flex"
      >
        Scroll
        <span className="grid size-9 place-items-center rounded-md border border-line">
          <ArrowDown className="size-3.5 animate-bounce" />
        </span>
      </motion.a>
    </section>
  );
}
