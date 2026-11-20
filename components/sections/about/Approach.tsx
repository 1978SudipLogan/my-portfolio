import { Code2, Database, Rocket, Search, type LucideIcon } from "lucide-react";
import { personal } from "@/data/personal";
import type { PersonalInfo } from "@/data/types";
import { Reveal } from "@/components/ui/Reveal";
import { Terminal } from "@/components/ui/Terminal";

const icons: Record<PersonalInfo["approach"][number]["icon"], LucideIcon> = {
  search: Search,
  database: Database,
  code: Code2,
  rocket: Rocket,
};

/** "How I build" pipeline next to the interactive terminal. */
export function Approach() {
  return (
    <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <h3 className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{">"}</span> How I build software
        </h3>
        <ol className="relative space-y-3">
          {personal.approach.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <Reveal
                as="li"
                key={step.title}
                delay={0.08 * i}
                y={18}
                className="glow-hover group flex items-start gap-4 rounded-xl border border-line bg-surface/50 p-5"
                whileHover={{ x: 4 }}
              >
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-lg border border-accent/25 bg-accent/[0.07] text-accent">
                    <Icon className="size-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]" />
                    <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full border border-line-strong bg-ink font-mono text-[10px] text-accent">
                      {i + 1}
                    </span>
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
      <Reveal className="lg:col-span-6" delay={0.1}>
        <h3 className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{">"}</span> Or just ask the terminal
        </h3>
        <Terminal />
      </Reveal>
    </div>
  );
}
