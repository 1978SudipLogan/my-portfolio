"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}[]=+*#$";
const CELL = 16;
const FRAME_MS = 70; // ~14fps is plenty for a background texture

/**
 * Subtle matrix-style glyph rain on a 2D canvas.
 * Desktop/tablet only unless `force` is set: it never starts on small screens or with reduced motion,
 * and pauses when scrolled out of view or when the tab is hidden.
 */
export function MatrixRain({ className = "", force = false }: { className?: string; force?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ok = window.matchMedia(
      force ? "(prefers-reduced-motion: no-preference)" : "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    if (!ok.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = 0;
    let height = 0;
    let drops: number[] = [];

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      width = r.width;
      height = r.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${CELL - 3}px "JetBrains Mono", ui-monospace, monospace`;
      drops = Array.from({ length: Math.ceil(width / CELL) }, () => Math.floor((Math.random() * -height) / CELL));
    };
    resize();

    let raf = 0;
    let last = 0;
    let visible = true;

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden || t - last < FRAME_MS) return;
      last = t;
      // Fade previous frame toward transparent so trails stay soft.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * CELL;
        ctx.fillStyle = Math.random() > 0.97 ? "rgba(0, 229, 255, 0.9)" : "rgba(0, 255, 136, 0.8)";
        ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * CELL, y);
        drops[i] = y > height && Math.random() > 0.975 ? 0 : drops[i] + 1;
      }
    };
    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [force]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
