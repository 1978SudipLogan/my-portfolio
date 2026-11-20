"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = { value: number; decimals?: number; delay?: number; duration?: number };

const format = (n: number, decimals: number) =>
  n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * Counts from 0 to `value` the first time it scrolls into view.
 * Writes straight to the DOM (no re-renders). SSR, no-JS and reduced motion show the final value.
 */
export function CountUp({ value, decimals = 0, delay = 0, duration = 1.8 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || reduced || !el) return;
    el.textContent = format(0, decimals);
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => (el.textContent = format(n, decimals)),
    });
    return () => controls.stop();
  }, [inView, reduced, value, delay, decimals, duration]);

  return <span ref={ref}>{format(value, decimals)}</span>;
}
