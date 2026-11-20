"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Award, Briefcase, GraduationCap, Rocket, Sparkles, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { personal } from "@/data/personal";
import type { PersonalInfo } from "@/data/types";

const icons: Record<PersonalInfo["journey"][number]["icon"], LucideIcon> = {
  graduation: GraduationCap,
  award: Award,
  briefcase: Briefcase,
  rocket: Rocket,
  sparkles: Sparkles,
};

/**
 * Personal journey timeline. The connecting line fills with scroll progress
 * (horizontal on large screens, vertical below); milestones pop in one by one.
 */
export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const items = personal.journey;
  const last = items.length - 1;

  return (
    <div className="mt-24">
      <h3 className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="text-accent">{">"}</span> The journey so far
      </h3>
      <ol ref={ref} className="relative grid gap-8 pl-8 lg:grid-cols-6 lg:gap-4 lg:pl-0 lg:pt-12">
        {/* Track + scroll-driven fill */}
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line lg:inset-x-[8%] lg:bottom-auto lg:top-[23px] lg:h-px lg:w-auto" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progress }}
          className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent to-iris lg:hidden"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-[8%] top-[23px] hidden h-px origin-left bg-gradient-to-r from-accent to-iris shadow-[0_0_10px_rgb(0_255_136/0.6)] lg:block"
        />
        {items.map((m, i) => {
          const Icon = icons[m.icon];
          const now = i === last;
          return (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 0.7, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
              className="group relative lg:text-center"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-8 top-0.5 grid size-[15px] place-items-center rounded-full border-2 bg-ink transition-transform duration-500 group-hover:scale-125 lg:-top-[31px] lg:left-1/2 lg:-translate-x-1/2 ${
                  now ? "border-accent shadow-[0_0_14px_rgb(0_255_136/0.8)]" : "border-line-strong group-hover:border-accent"
                }`}
              >
                {now && <span className="size-1.5 animate-ping rounded-full bg-accent" />}
              </span>
              <div className="rounded-xl border border-transparent p-1 transition-colors duration-500 lg:px-2 lg:py-3 lg:group-hover:border-line lg:group-hover:bg-surface/60">
                <span className="mb-3 inline-grid size-9 place-items-center rounded-lg border border-accent/20 bg-accent/[0.07] text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]">
                  <Icon className="size-4" />
                </span>
                <p className={`font-mono text-xs ${now ? "text-accent" : "text-accent/70"}`}>{m.when}</p>
                <p className="mt-1 font-display text-base font-semibold leading-snug tracking-tight">{m.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.text}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
