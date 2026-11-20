import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";
import { activeSocials } from "@/data/socials";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Magnetic } from "@/components/ui/Magnetic";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/SectionHeading";
import { BackToTop, CopyEmail, LocalTime } from "./FooterParts";
import { FooterSignature } from "./FooterSignature";

const colTitle = "mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-dim";

export function Footer() {
  const contacts = [
    personal.email && { label: personal.email, href: `mailto:${personal.email}`, icon: <Mail className="size-4" />, external: false },
    personal.phone && {
      label: personal.phone,
      href: `tel:${personal.phone.replace(/[^\d+]/g, "")}`,
      icon: <Phone className="size-4" />,
      external: false,
    },
    ...activeSocials.map((s) => ({ label: s.label, href: s.href, icon: <BrandIcon icon={s.icon} />, external: true })),
  ].filter(Boolean) as { label: string; href: string; icon: ReactNode; external: boolean }[];

  return (
    <footer className="relative isolate overflow-hidden border-t border-line">
      {/* Neon beam sweeping along the top edge */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px overflow-hidden">
        <div className="footer-beam h-full w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent" />
      </div>
      <div className="hairline-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[140px]" />

      <div className="mx-auto max-w-6xl px-5 pb-32 pt-20 md:px-6 md:pb-10 md:pt-24">
        {/* Closing call to action */}
        <Reveal>
          <div className="beam relative overflow-hidden rounded-2xl border border-line-strong bg-surface/70 p-7 backdrop-blur md:p-12" data-beam="always">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-[90px]" />
            <p className="font-mono text-xs text-accent">
              <span className="text-dim">$</span> ./start-project --with {personal.shortName.toLowerCase()}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              <MaskReveal>
                Have an idea? <Accent>Let&apos;s build it.</Accent>
              </MaskReveal>
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              {personal.availability} — {personal.workPreference.toLowerCase()}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_0_28px_-8px_rgb(0_255_136/0.6)] transition-all hover:bg-accent-soft hover:shadow-[0_0_36px_-6px_rgb(0_255_136/0.75)]"
                >
                  Start a project
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <CopyEmail />
            </div>
          </div>
        </Reveal>

        {/* Columns */}
        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <Reveal className="sm:col-span-2 lg:col-span-5" y={18}>
            <div className="flex items-center gap-4">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/50">
                <Image src={personal.photo} alt="" fill sizes="56px" className="object-cover object-[50%_25%]" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">{personal.name}</p>
                <p className="font-mono text-xs text-accent">{personal.role}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{personal.intro}</p>
            <dl className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <MapPin className="size-4 text-accent" />
                <dt className="sr-only">Location</dt>
                <dd className="text-muted">{personal.location}</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="size-4 text-accent" />
                <dt className="text-muted">Local time</dt>
                <dd>
                  <LocalTime />
                </dd>
              </div>
              {personal.available && (
                <div className="flex items-center gap-2.5">
                  <span className="relative ml-1 mr-0.5 grid size-2 place-items-center">
                    <span className="absolute size-2 animate-ping rounded-full bg-mint/60" />
                    <span className="size-2 rounded-full bg-mint" />
                  </span>
                  <dt className="sr-only">Status</dt>
                  <dd className="text-fg/85">{personal.availability}</dd>
                </div>
              )}
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.08} y={18}>
            <nav aria-label="Footer">
              <h3 className={colTitle}>
                <span className="text-accent">{"//"}</span> Navigate
              </h3>
              <ul className="space-y-1">
                {navItems.map((n, i) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="group flex items-center gap-3 rounded-md py-1.5 text-muted transition-colors hover:text-accent">
                      <span className="font-mono text-[11px] text-dim transition-colors group-hover:text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">{n.label}</span>
                      <ArrowRight className="size-3.5 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.16} y={18}>
            <h3 className={colTitle}>
              <span className="text-accent">{"//"}</span> Connect
            </h3>
            <ul className="space-y-2">
              {contacts.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="glow-hover group flex items-center gap-3 rounded-lg border border-line bg-ink/40 px-4 py-3 text-sm text-fg/85 transition-colors hover:text-accent"
                  >
                    <span className="text-accent transition-transform duration-300 group-hover:scale-110">{c.icon}</span>
                    <span className="min-w-0 flex-1 truncate">{c.label}</span>
                    <ArrowUpRight className="size-4 text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-20">
          <FooterSignature />
        </div>

        <div className="mt-10 flex flex-col-reverse gap-6 border-t border-line pt-6 font-mono text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {personal.copyrightYear} {personal.name}. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
