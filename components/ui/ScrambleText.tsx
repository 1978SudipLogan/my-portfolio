"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

type Props = {
  text: string;
  className?: string;
  /** Run once on mount after this many ms. Omit to only scramble on hover. */
  autoplayDelay?: number;
  /** Also scramble when the pointer enters. */
  onHover?: boolean;
};

/**
 * "Decrypting" text effect. Screen readers always get the real text; the
 * animated glyphs are written straight to an aria-hidden span (no re-renders).
 */
export function ScrambleText({ text, className = "", autoplayDelay, onHover = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const reduced = useReducedMotion();

  const run = useCallback(() => {
    const el = ref.current;
    if (!el || reduced) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const duration = 650;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(p * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        out += i < revealed || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text, reduced]);

  useEffect(() => {
    if (autoplayDelay === undefined) return;
    const t = window.setTimeout(run, autoplayDelay);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf.current);
    };
  }, [autoplayDelay, run]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <span className={className} onPointerEnter={onHover ? run : undefined}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
