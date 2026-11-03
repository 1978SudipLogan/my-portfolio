import { Briefcase, Building2, Clock, Layers, Mail, MapPin, Phone, Rocket, Smartphone, type LucideIcon } from "lucide-react";
import { personal } from "@/data/personal";
import type { PersonalInfo } from "@/data/types";
import { activeSocials } from "@/data/socials";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const strengthIcons: Record<PersonalInfo["strengths"][number]["icon"], LucideIcon> = {
  layers: Layers,
  smartphone: Smartphone,
  building: Building2,
  rocket: Rocket,
};

const initials = personal.name
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2);

function ProfileCard() {
  const facts = [
    { icon: Briefcase, label: "Currently", value: `${personal.current.role} @ ${personal.current.company}` },
    { icon: MapPin, label: "Based in", value: personal.location },
    { icon: Clock, label: "Open to", value: personal.workPreference },
  ];
  const reach = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/[^\d+]/g, "")}` },
  ].filter((r) => r.value.trim() !== "");
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-line bg-ink-2/80 p-6 md:p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/15 blur-3xl" />
      <div className="flex items-center gap-4">
        <div className="relative shrink-0 rounded-full bg-gradient-to-br from-accent-soft via-accent to-iris p-[2px]">
          <div className="grid size-16 place-items-center rounded-full bg-ink-2 font-display text-xl font-bold tracking-tight">
            {initials}
          </div>
          {personal.available && (
            <span className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-ink-2 bg-mint" />
          )}
        </div>
        <div className="min-w-0">
          <p className="font-display text-xl font-semibold tracking-tight">{personal.name}</p>
          <p className="text-sm text-muted">{personal.role}</p>
        </div>
      </div>

      <dl className="mt-6 space-y-3.5 border-t border-line pt-6">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-accent" />
            <div className="text-sm">
              <dt className="text-dim">{label}</dt>
              <dd className="text-fg/90">{value}</dd>
            </div>
          </div>
        ))}
        {reach.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-accent" />
            <div className="min-w-0 text-sm">
              <dt className="text-dim">{label}</dt>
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
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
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
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <BrandIcon icon={s.icon} />
          </a>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-28 md:px-6 md:py-36">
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
            <ProfileCard />
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line">
              {personal.stats.map((s) => (
                <div key={s.label} className="bg-ink-2 p-5 md:p-6">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block bg-gradient-to-br from-fg to-fg/60 bg-clip-text font-display text-4xl font-semibold tracking-tight text-transparent">
                      {s.value}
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
              <SpotlightCard className="group h-full rounded-3xl border border-line bg-ink-2/60 p-6 transition-colors duration-500 hover:border-line-strong">
                <span className="grid size-10 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-500 group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
                <h4 className="mt-5 font-display text-lg font-semibold tracking-tight">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
