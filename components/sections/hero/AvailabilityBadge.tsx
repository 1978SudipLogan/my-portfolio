"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase, Clock } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { personal } from "@/data/personal";

/** The "available" pill opens a tiny status card — hover on desktop, tap anywhere. */
export function AvailabilityBadge() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!personal.available) return null;

  return (
    <div
      ref={wrap}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group inline-flex items-center gap-2 rounded-md border border-accent/25 bg-accent/[0.06] px-3.5 py-1.5 font-mono text-xs text-fg/90 backdrop-blur transition-[border-color,box-shadow] hover:border-accent/60 hover:shadow-[0_0_20px_-6px_rgb(0_255_136/0.6)]"
      >
        <span className="relative grid size-2 place-items-center">
          <span className="absolute size-2 animate-ping rounded-full bg-mint/60" />
          <span className="size-2 rounded-full bg-mint" />
        </span>
        {personal.availability}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role="region"
            aria-label="Availability details"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 top-full z-30 pt-2"
          >
            <div className="w-72 rounded-xl border border-line-strong bg-ink-2/95 p-4 font-mono text-xs shadow-[0_0_40px_-14px_rgb(0_255_136/0.6)] backdrop-blur-xl">
              <p className="text-accent">
                <span className="text-dim">$</span> status --now
              </p>
              <ul className="mt-3 space-y-2.5 text-fg/85">
                <li className="flex items-start gap-2">
                  <Briefcase className="mt-px size-3.5 shrink-0 text-accent" />
                  {personal.current.role} @ {personal.current.company}
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-px size-3.5 shrink-0 text-accent" />
                  Open to {personal.workPreference}
                </li>
              </ul>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="group/cta mt-4 inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                Start a conversation
                <ArrowRight className="size-3.5 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
