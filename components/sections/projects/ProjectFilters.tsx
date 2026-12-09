"use client";

import { motion } from "framer-motion";

/** Filter pills with an animated active indicator. Renders nothing when there is nothing to filter. */
export function ProjectFilters({
  options,
  value,
  onChange,
}: {
  options: readonly string[];
  value: string;
  onChange: (next: string) => void;
}) {
  if (options.length < 3) return null;
  return (
    <div role="group" aria-label="Filter projects" className="-mt-6 mb-14 flex flex-wrap gap-2 md:mb-20 md:mt-0 md:justify-end">
      {options.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          aria-pressed={value === c}
          className={`relative rounded-md border px-4 py-2 text-sm transition-colors ${
            value === c ? "border-transparent text-ink" : "border-line text-muted hover:text-fg"
          }`}
        >
          {value === c && (
            <motion.span
              layoutId="filter-pill"
              className="absolute inset-0 -z-10 rounded-md bg-accent"
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
            />
          )}
          <span className="relative">{c}</span>
        </button>
      ))}
    </div>
  );
}
