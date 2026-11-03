import { skillGroups } from "@/data/skills";
import { skillIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden border-y border-line bg-ink-2/50 py-28 md:py-36">
      <div className="hairline-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />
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
          description="The stack I reach for, grouped by what it helps me deliver."
        />

        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = skillIcons[g.icon];
            return (
              <div key={g.id} className="bg-ink/95">
              <Reveal delay={(i % 3) * 0.08} y={18} className="h-full">
                <SpotlightCard className="group h-full p-7 md:p-8">
                  <div className="flex items-center gap-3">
                    <Icon className="size-5 text-accent transition-transform duration-500 group-hover:scale-125" />
                    <h3 className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">{g.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{g.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-line bg-ink-2/70 px-2.5 py-1.5 font-mono text-xs text-fg/80 transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
