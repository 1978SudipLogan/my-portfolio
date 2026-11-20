import { Check } from "lucide-react";
import { services } from "@/data/services";
import { serviceIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-5 py-28 md:px-6 md:py-36">
      <SectionHeading
        index="02"
        eyebrow="Services"
        title={
          <>
            What I can <Accent>build</Accent> for you.
          </>
        }
        description="From web and mobile apps to backend APIs and startup MVPs — built end to end with a modern JavaScript stack."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          return (
            <Reveal
              key={s.title}
              delay={(i % 3) * 0.08}
              className={`h-full ${services.length % 3 === 2 && i === services.length - 1 ? "lg:col-span-2" : ""}`}
            >
              <SpotlightCard className="beam glow-hover group h-full rounded-xl border border-line bg-surface/70 p-7 transition-transform duration-500 hover:-translate-y-1">
                <div className="mb-10 flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-lg border border-accent/25 bg-accent/[0.07] text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-accent/70">0{i + 1}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 font-mono text-[13px] text-fg/80">
                      <Check className="size-3.5 text-mint" /> {d}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
