import Image from "next/image";
import { Briefcase, Building2, Clock, GraduationCap, Layers, Mail, MapPin, Phone, Rocket, Smartphone, type LucideIcon } from "lucide-react";
import { personal } from "@/data/personal";
import type { PersonalInfo } from "@/data/types";
import { activeSocials } from "@/data/socials";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TerminalBar } from "@/components/ui/TerminalBar";
import { CountUp } from "@/components/ui/CountUp";
import { parseStat } from "@/lib/stat";
import { FloatingGlyphs } from "@/components/ui/FloatingGlyphs";
import { Tilt } from "@/components/ui/Tilt";
import { Approach } from "./about/Approach";
import { Journey } from "./about/Journey";

const strengthIcons: Record<PersonalInfo["strengths"][number]["icon"], LucideIcon> = {
  layers: Layers,
  smartphone: Smartphone,
  building: Building2,
  rocket: Rocket,
};

function ProfileCard() {
  const facts = [
    { icon: Briefcase, label: "Currently", value: `${personal.current.role} @ ${personal.current.company}` },
    { icon: MapPin, label: "Based in", value: personal.location },
    { icon: GraduationCap, label: "Education", value: `${personal.education.degree} · ${personal.education.school} (${personal.education.period}) · ${personal.education.grade}` },
    { icon: Clock, label: "Open to", value: personal.workPreference },
  ];
  const reach = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/[^\d+]/g, "")}` },
  ].filter((r) => r.value.trim() !== "");
  return (
    <div className="beam glow-hover group/profile relative overflow-hidden rounded-xl border border-line bg-surface/80 p-6 md:p-7">
      <TerminalBar path="~/profile" className="-mx-6 -mt-6 md:-mx-7 md:-mt-7" />
      <div className="relative -mx-6 mb-6 aspect-[6/5] overflow-hidden md:-mx-7">
        <Image
          src={personal.photo}
          alt={`Portrait of ${personal.name}`}
          fill
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 600px, 100vw"
          className="object-cover object-[50%_22%] transition-transform duration-[1.2s] ease-out-expo group-hover/profile:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface from-15% via-surface/50 via-40% to-transparent to-70%" />
        {personal.available && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md border border-accent/30 bg-ink/70 px-3 py-1 font-mono text-xs text-fg/90 backdrop-blur">
            <span className="size-2 animate-pulse-dot rounded-full bg-mint" /> Available
          </span>
        )}
        <div className="absolute inset-x-6 bottom-5 md:inset-x-7">
          <p className="font-display text-2xl font-semibold tracking-tight">{personal.name}</p>
          <p className="font-mono text-xs text-accent">{personal.role}</p>
        </div>
      </div>

      <dl className="space-y-3.5">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-accent" />
            <div className="text-sm">
              <dt className="font-mono text-xs text-dim">{label}</dt>
              <dd className="text-fg/90">{value}</dd>
            </div>
          </div>
        ))}
        {reach.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-accent" />
            <div className="min-w-0 text-sm">
              <dt className="font-mono text-xs text-dim">{label}</dt>
              <dd>
                <a href={href} className="break-all text-fg/90 underline-offset-4 hover:text-accent hover:underline">
                  {value}
                </a>
              </dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex items-center gap-2">
        <a
          href="#contact"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-ink shadow-[0_0_20px_-8px_rgb(0_255_136/0.7)] transition-colors hover:bg-accent-soft"
        >
          <Mail className="size-4" /> Hire me
        </a>
        {activeSocials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <BrandIcon icon={s.icon} />
          </a>
        ))}
      </div>
    </div>
  );
}

function StatValue({ raw }: { raw: string }) {
  const p = parseStat(raw);
  if (!p) return raw;
  return (
    <>
      {p.prefix}
      <CountUp value={p.value} decimals={p.decimals} />
      {p.suffix}
    </>
  );
}

export function About() {
  return (
    <section id="about" className="relative isolate mx-auto max-w-6xl px-5 py-28 md:px-6 md:py-36">
      <FloatingGlyphs />
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            index="01"
            eyebrow="About"
            title={
              <>
                Full-stack developer, <Accent>product mindset.</Accent>
              </>
            }
          />
          <div className="-mt-4 space-y-6 text-lg leading-relaxed text-muted md:-mt-8">
            {personal.about.map((p, i) => (
              <Reveal key={i} delay={0.06 * i}>
                <p className={`text-pretty ${i === 0 ? "text-xl text-fg/90 md:text-2xl md:leading-snug" : ""}`}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5 lg:pt-4">
          <Reveal>
            <Tilt max={4} className="rounded-xl">
              <ProfileCard />
            </Tilt>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {personal.stats.map((s) => (
                <div key={s.label} className="bg-surface/90 p-5 transition-colors hover:bg-ink-2 md:p-6">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="text-gradient block font-mono text-4xl font-semibold tracking-tight">
                      <StatValue raw={s.value} />
                    </span>
                    <span className="mt-1.5 block text-sm leading-snug text-muted">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <h3 className="sr-only">What I bring</h3>
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {personal.strengths.map((s, i) => {
          const Icon = strengthIcons[s.icon];
          return (
            <Reveal key={s.title} delay={0.06 * i} className="h-full">
              <SpotlightCard className="glow-hover group h-full rounded-xl border border-line bg-surface/60 p-6">
                <span className="grid size-10 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent transition-[transform,box-shadow] duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg] group-hover:shadow-[0_0_20px_-4px_rgb(0_255_136/0.6)]">
                  <Icon className="size-5" />
                </span>
                <h4 className="mt-5 font-display text-lg font-semibold tracking-tight">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <Journey />
      <Approach />
    </section>
  );
}
