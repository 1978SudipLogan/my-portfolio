"use client";

import type { HTMLAttributes, PointerEvent } from "react";

/** A card whose border glow follows the pointer (CSS variables only, no re-render). */
export function SpotlightCard({ className = "", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onPointerMove={onMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </div>
  );
}
