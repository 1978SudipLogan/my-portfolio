"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { personal } from "@/data/personal";
import { showToast } from "@/lib/easter";

/**
 * The oversized outlined name at the bottom of the page. Letters rise in when
 * it scrolls into view and light up under the pointer; reaching it for the
 * first time in a session unlocks a small achievement.
 */
export function FooterSignature() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const letters = personal.shortName.split("");

  useEffect(() => {
    if (!inView) return;
    try {
      if (sessionStorage.getItem("eof")) return;
      sessionStorage.setItem("eof", "1");
    } catch {}
    const t = window.setTimeout(
      () => showToast({ title: "Achievement unlocked", text: "You scrolled all the way to EOF. Thanks for reading — say hi!" }),
      600,
    );
    return () => window.clearTimeout(t);
  }, [inView]);

  return (
    <div ref={ref}>
      <p className="mb-3 font-mono text-xs text-dim">
        <span className="text-accent">{"<EOF>"}</span> you made it to the bottom — thanks for scrolling.
      </p>
      <p className="flex select-none font-display text-[clamp(4rem,17vw,14rem)] font-bold leading-[0.8] tracking-[-0.06em]"
      >
        <span className="sr-only">{personal.shortName}</span>
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            initial={{ y: "40%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : undefined}
            transition={{ duration: 0.9, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block text-transparent transition-[color,transform,text-shadow] duration-300 [-webkit-text-stroke:1px_rgb(0_255_136/0.22)] hover:-translate-y-2 hover:text-accent hover:[text-shadow:0_0_40px_rgb(0_255_136/0.55)]"
          >
            {ch}
          </motion.span>
        ))}
        <span aria-hidden="true" className="animate-blink text-accent">
          _
        </span>
      </p>
    </div>
  );
}
