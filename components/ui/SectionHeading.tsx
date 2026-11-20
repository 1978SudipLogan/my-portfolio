import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { DrawLine, MaskReveal } from "./MaskReveal";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

/** Blinking block cursor — purely decorative. */
export function Cursor({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block animate-blink bg-accent align-middle ${className}`} />;
}

export function SectionHeading({ index, eyebrow, title, description, align = "left" }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={`mb-14 md:mb-20 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p
        className={`mb-5 inline-flex items-center gap-2 rounded-md border border-line bg-ink-2/70 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-muted ${centered ? "mx-auto" : ""}`}
      >
        <span aria-hidden="true" className="text-accent">
          {">"}
        </span>
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="text-dim">
          {"//"}
        </span>
        {eyebrow}
        <Cursor className="ml-0.5 h-3.5 w-[7px]" />
      </p>
      <h2 className="font-display text-[clamp(2.1rem,5.2vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-balance">
        <MaskReveal delay={0.1}>{title}</MaskReveal>
      </h2>
      <DrawLine delay={0.35} className={`mt-6 w-24 ${centered ? "mx-auto" : ""}`} />
      {description && (
        <p className={`mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** Accent phrase inside headings: neon green → cyan. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-gradient">{children}</span>;
}
