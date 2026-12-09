"use client";

import { X } from "lucide-react";
import type { TechNode } from "@/data/types";

/** Info card for the selected technology. Only shows what the data actually has. */
export function TechPanel({ node, onClose, className = "" }: { node: TechNode; onClose: () => void; className?: string }) {
  return (
    <aside
      aria-label={`${node.label} details`}
      className={`rounded-xl border border-accent/30 bg-ink/90 p-5 shadow-[0_0_40px_-16px_rgb(0_255_136/0.5)] backdrop-blur ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent/80">{node.category}</p>
          <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">{node.label}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="grid size-8 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
        >
          <X className="size-4" />
        </button>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{node.blurb}</p>
      {node.projects.length > 0 && (
        <div className="mt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Used in</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {node.projects.map((p) => (
              <li key={p.slug}>
                <a
                  href="#work"
                  className="inline-block rounded-md border border-line bg-ink-2/70 px-2.5 py-1 font-mono text-xs text-fg/85 transition-colors hover:border-accent/60 hover:text-accent"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
