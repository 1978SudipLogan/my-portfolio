"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trophy, X } from "lucide-react";
import { useEffect, useState } from "react";
import { TOAST_EVENT, type ToastDetail } from "@/lib/easter";

/** "Achievement unlocked" toasts for the easter eggs. Announced politely to screen readers. */
export function Toaster() {
  const [toast, setToast] = useState<(ToastDetail & { id: number }) | null>(null);

  useEffect(() => {
    let t = 0;
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<ToastDetail>).detail;
      setToast({ ...detail, id: Date.now() });
      window.clearTimeout(t);
      t = window.setTimeout(() => setToast(null), 5200);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(TOAST_EVENT, onToast);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-[85] flex justify-center px-4 md:bottom-8 md:justify-start md:pl-8"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-auto flex max-w-sm items-start gap-3 rounded-xl border border-accent/40 bg-ink-2/95 p-4 pr-3 shadow-[0_0_40px_-12px_rgb(0_255_136/0.55)] backdrop-blur-xl"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
              <Trophy className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{toast.title}</p>
              <p className="mt-1 text-sm text-fg/85">{toast.text}</p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss"
              className="grid size-7 shrink-0 place-items-center rounded-md text-dim transition-colors hover:text-fg"
            >
              <X className="size-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
