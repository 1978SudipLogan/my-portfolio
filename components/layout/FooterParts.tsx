"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

/** Live local time in Noida (IST), with a blinking colon. Renders a placeholder until mounted to avoid hydration drift. */
export function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 15_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  const parts = now
    ? new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false })
        .format(now)
        .split(":")
    : ["--", "--"];
  return (
    <time suppressHydrationWarning dateTime={now?.toISOString()} className="font-mono tabular-nums text-fg">
      {parts[0]}
      <span className="animate-blink">:</span>
      {parts[1]} <span className="text-dim">IST</span>
    </time>
  );
}

/** Email chip that copies the address on click, with inline confirmation. */
export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  if (!personal.email) return null;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : `Copy email address ${personal.email}`}
      className="group inline-flex max-w-full items-center gap-2.5 rounded-md border border-line-strong bg-ink/60 px-4 py-3 font-mono text-sm text-fg/85 backdrop-blur transition-colors hover:border-accent/60 hover:text-accent"
    >
      <span className="truncate">{personal.email}</span>
      <span className="relative grid size-4 shrink-0 place-items-center">
        <motion.span initial={false} animate={{ scale: copied ? 0 : 1, opacity: copied ? 0 : 1 }} className="absolute">
          <Copy className="size-4 text-dim transition-colors group-hover:text-accent" />
        </motion.span>
        <motion.span initial={false} animate={{ scale: copied ? 1 : 0, opacity: copied ? 1 : 0 }} className="absolute">
          <Check className="size-4 text-mint" />
        </motion.span>
      </span>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}

/** Back-to-top button whose ring fills with page scroll progress. */
export function BackToTop() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
    <a
      id="footer-top"
      href="#top"
      className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
    >
      Back to top
      <span className="relative grid size-11 place-items-center">
        <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="22" cy="22" r="20" fill="none" strokeWidth="1.5" className="stroke-line" />
          <motion.circle
            cx="22"
            cy="22"
            r="20"
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="stroke-accent"
            style={{ pathLength: progress }}
          />
        </svg>
        <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-1" />
      </span>
    </a>
  );
}
