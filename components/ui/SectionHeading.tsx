import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ index, eyebrow, title, description, align = "left" }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={`mb-14 md:mb-20 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p
        className={`mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted ${centered ? "justify-center" : ""}`}
      >
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-balance">
        {title}
      </h2>
      {description && (
        <p className={`mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** Italic serif accent used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic tracking-[-0.01em] text-accent-soft">{children}</span>;
}
