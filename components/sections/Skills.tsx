"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { skillIcons } from "@/components/ui/icons";
import { Constellation } from "@/components/ui/Constellation";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Tilt } from "@/components/ui/Tilt";
import { SkillsUniverse } from "./skills/SkillsUniverse";

const chipList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } },
};
const chip = {
  hidden: { opacity: 0, y: 10, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Skills() {
  return (
    <section id="skills" className="relative isolate overflow-hidden border-y border-line bg-ink-2/50 py-28 md:py-36">
      <div className="hairline-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <Constellation className="pointer-events-none absolute inset-0 -z-10 hidden size-full md:block" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionHeading
          index="04"
          eyebrow="Skills & technologies"
          align="center"
          title={
            <>
              The stack I <Accent>ship with.</Accent>
            </>
          }
          description="The stack I reach for, grouped by what it helps me deliver. Hover around — it's alive."
        />

        <SkillsUniverse />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = skillIcons[g.icon];
            return (
              <Reveal key={g.id} delay={(i % 3) * 0.08} y={18} className="h-full">
                <Tilt max={5} className="h-full rounded-xl">
                  <SpotlightCard className="beam glow-hover group h-full rounded-xl border border-line bg-ink/85 p-7 backdrop-blur-sm md:p-8">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-lg border border-accent/25 bg-accent/[0.07] text-accent transition-[transform,box-shadow] duration-500 group-hover:rotate-[-10deg] group-hover:scale-110 group-hover:shadow-[0_0_22px_-4px_rgb(0_255_136/0.6)]">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">{g.title}</h3>
                      <span className="ml-auto font-mono text-xs text-dim">{String(g.items.length).padStart(2, "0")}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{g.description}</p>
                    <motion.ul
                      variants={chipList}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {g.items.map((s) => (
                        <motion.li
                          key={s}
                          variants={chip}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.9 }}
                          className="cursor-default rounded-md border border-line bg-ink-2/70 px-2.5 py-1.5 font-mono text-xs text-fg/80 transition-[color,border-color,box-shadow] duration-300 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_-6px_rgb(0_255_136/0.7)]"
                        >
                          {s}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </SpotlightCard>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
