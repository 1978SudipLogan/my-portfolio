"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Shuffle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/navigation";
import { TerminalBar } from "@/components/ui/TerminalBar";

const QUIPS = [
  "This page was refactored out of existence.",
  "404: page went to get coffee and never came back.",
  "It works on my machine. Just not this URL.",
  "The route you requested has been garbage-collected.",
  "Even git log can't find this one.",
];

/** Playful terminal-style 404 with a glitching code and quick links back home. */
export function NotFoundTerminal() {
  const path = usePathname();
  const [quip, setQuip] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-xl text-center"
    >
      <h1
        data-text="404"
        className="glitch font-display text-[clamp(6rem,28vw,11rem)] font-bold leading-none tracking-[-0.06em] text-gradient"
      >
        404
      </h1>

      <div className="mt-8 overflow-hidden rounded-xl border border-line bg-ink/90 text-left font-mono text-[13px] shadow-[0_0_60px_-30px_rgb(0_255_136/0.6)]">
        <TerminalBar path="~/404" />
        <div className="space-y-1.5 p-5 leading-relaxed">
          <p>
            <span className="text-accent">❯</span> cd {path}
          </p>
          <p className="text-[#ff8a80]">bash: cd: {path}: No such file or directory</p>
          <p>
            <span className="text-accent">❯</span> fortune
          </p>
          <p className="text-fg/75" aria-live="polite">
            {QUIPS[quip]}
          </p>
          <p>
            <span className="text-accent">❯</span> ls ~/
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {navItems.map((n) => (
              <Link key={n.id} href={`/#${n.id}`} className="text-iris underline-offset-2 hover:underline">
                {n.id}/
              </Link>
            ))}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-ink shadow-[0_0_28px_-8px_rgb(0_255_136/0.6)] transition-colors hover:bg-accent-soft"
        >
          <ArrowLeft className="size-4" /> Take me home
        </Link>
        <button
          type="button"
          onClick={() => setQuip((q) => (q + 1) % QUIPS.length)}
          className="inline-flex items-center gap-2 rounded-md border border-line-strong px-5 py-3 text-sm transition-colors hover:border-accent/60 hover:text-accent"
        >
          <Shuffle className="size-4" /> Another excuse
        </button>
      </div>
    </motion.div>
  );
}
