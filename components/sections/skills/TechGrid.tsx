"use client";

import type { TechNode } from "@/data/types";

/**
 * 2D version of the universe: a responsive grid on larger screens and a horizontal scroll-snap strip on phones.
 * Also the accessible list of technologies (real buttons).
 */
export function TechGrid({
  nodes,
  selectedId,
  category,
  onSelect,
}: {
  nodes: TechNode[];
  selectedId: string | null;
  category: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <ul
      aria-label="Technologies"
      className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:grid-cols-4 lg:grid-cols-5"
    >
      {nodes.map((n) => {
        const selected = n.id === selectedId;
        const dim = category !== null && n.category !== category && !selected;
        return (
          <li key={n.id} className="shrink-0 snap-start sm:shrink">
            <button
              type="button"
              onClick={() => onSelect(selected ? null : n.id)}
              aria-pressed={selected}
              className={`flex h-full w-36 flex-col items-start gap-1 rounded-xl border p-4 text-left transition-[border-color,opacity,box-shadow,transform] duration-300 sm:w-full ${
                selected
                  ? "border-accent bg-accent/[0.08] shadow-[0_0_28px_-10px_rgb(0_255_136/0.7)]"
                  : "border-line bg-ink/80 hover:-translate-y-0.5 hover:border-accent/50"
              } ${dim ? "opacity-35" : ""}`}
            >
              <span className={`size-2.5 rounded-full ${selected ? "bg-accent shadow-[0_0_10px_rgb(0_255_136)]" : "bg-iris/70"}`} />
              <span className="mt-2 font-display text-base font-semibold">{n.label}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">{n.category}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
