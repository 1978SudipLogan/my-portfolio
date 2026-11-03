import { ArrowUp } from "lucide-react";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";
import { activeSocials } from "@/data/socials";
import { BrandIcon } from "@/components/ui/BrandIcon";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="hairline-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-6xl px-5 pb-32 pt-16 md:px-6 md:pb-10">
        <p
          aria-hidden="true"
          className="select-none font-display text-[clamp(4rem,17vw,14rem)] font-bold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(0_255_136/0.18)]"
        >
          {personal.shortName}
          <span className="animate-blink text-accent [-webkit-text-stroke:0]">_</span>
        </p>

        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-muted">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="transition-colors hover:text-accent">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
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
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-10 place-items-center rounded-md bg-accent text-ink shadow-[0_0_20px_-8px_rgb(0_255_136/0.7)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-dim md:flex-row md:justify-between">
          <p>
            © {personal.copyrightYear} {personal.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
