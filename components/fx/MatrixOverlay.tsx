"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MATRIX_EVENT } from "@/lib/easter";
import { MatrixRain } from "@/components/ui/MatrixRain";

const DURATION = 4200;

/** Full-screen glyph rain for a few seconds — the payoff of the Konami code and `matrix` terminal command. */
export function MatrixOverlay() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let t = 0;
    const start = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setOn(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => setOn(false), DURATION);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);
    window.addEventListener(MATRIX_EVENT, start);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(MATRIX_EVENT, start);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <AnimatePresence>
      {on && (
        <motion.div
          key="matrix"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          onClick={() => setOn(false)}
          className="fixed inset-0 z-[75] bg-ink/70"
        >
          <MatrixRain force className="size-full" />
          <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-mono text-sm tracking-[0.3em] text-accent [text-shadow:0_0_12px_rgb(0_255_136/0.8)]">
            WAKE UP, VISITOR…
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
