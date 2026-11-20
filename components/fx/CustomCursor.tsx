"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/lib/hooks";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, summary, [data-cursor]";

/**
 * Trailing neon ring + dot that follows a fine pointer, grows over interactive
 * elements and throws a small spark burst on click. The native cursor stays
 * visible — this only decorates it. Everything runs in one rAF loop writing
 * transforms directly; nothing re-renders. Not mounted on touch or reduced motion.
 */
export function CustomCursor() {
  const fine = useFinePointer();
  if (!fine) return null;
  return <CursorImpl />;
}

function CursorImpl() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const sparks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = ring.current;
    const d = dot.current;
    const layer = sparks.current;
    if (!r || !d || !layer) return;

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let scale = 1;
    let targetScale = 1;
    let shown = false;
    let raf = 0;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      scale += (targetScale - scale) * 0.2;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) + Math.abs(targetScale - scale) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        r.style.opacity = "1";
        d.style.opacity = "1";
      }
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      targetScale = hit ? 1.9 : 1;
      r.dataset.hover = hit ? "true" : "false";
      kick();
    };
    const onLeave = () => {
      shown = false;
      r.style.opacity = "0";
      d.style.opacity = "0";
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetScale = 0.75;
      kick();
      burst(layer, e.clientX, e.clientY);
    };
    const onUp = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      targetScale = hit ? 1.9 : 1;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <div
        ref={ring}
        className="absolute left-0 top-0 size-8 rounded-full border border-accent/60 opacity-0 shadow-[0_0_16px_-2px_rgb(0_255_136/0.45)] transition-[opacity,background-color,border-color] duration-300 will-change-transform data-[hover=true]:border-accent data-[hover=true]:bg-accent/[0.06]"
      />
      <div ref={dot} className="absolute left-0 top-0 size-1.5 rounded-full bg-accent opacity-0 will-change-transform" />
      <div ref={sparks} className="absolute inset-0" />
    </div>
  );
}

/** Eight short neon lines flying outward from the click point, then removed. */
function burst(layer: HTMLElement, x: number, y: number) {
  const count = 8;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    const angle = (i / count) * 360 + Math.random() * 20;
    s.className = "absolute left-0 top-0 h-px w-2.5 origin-left rounded-full bg-accent";
    s.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
    layer.appendChild(s);
    s.animate(
      [
        { transform: `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) translateX(4px) scaleX(1)`, opacity: 1 },
        { transform: `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) translateX(22px) scaleX(0.2)`, opacity: 0 },
      ],
      { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    ).onfinish = () => s.remove();
  }
}
