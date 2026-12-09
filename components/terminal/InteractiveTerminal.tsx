"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COMMAND_NAMES } from "./commands";
import { useTerminal, type Line } from "./useTerminal";
import { personal } from "@/data/personal";
import { Cursor } from "@/components/ui/SectionHeading";
import { TerminalBar } from "@/components/ui/TerminalBar";

const tone: Record<Line["kind"], string> = {
  in: "text-fg",
  out: "text-fg/80",
  err: "text-[#ff8a80]",
  sys: "text-accent",
};

/** Full-height interactive terminal for the 404 page. Everything runs locally against static data. */
export function InteractiveTerminal({ path, onMatrix }: { path: string; onMatrix: () => boolean }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const { lines, value, setValue, ready, run, onKeyDown } = useTerminal({ go: (href) => router.push(href), toggleMatrix: onMatrix });

  // Always keep the latest output in view.
  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, value]);

  // Focus the prompt once boot finishes (desktop only, so phones don't get the keyboard thrown up unprompted).
  useEffect(() => {
    if (ready && window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
  }, [ready]);

  const typed = value.trim().toLowerCase();
  const suggestions = typed ? COMMAND_NAMES.filter((n) => n.startsWith(typed) && n !== typed) : [];
  const chips = suggestions.length ? suggestions : COMMAND_NAMES;
  const prompt = `${personal.shortName.toLowerCase()}@portfolio:~$`;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-ink/90 font-mono text-[13px] shadow-[0_0_80px_-30px_rgb(0_255_136/0.55)] focus-within:border-accent/50">
      <TerminalBar path={`${prompt} ${path}`} />

      <div
        ref={screen}
        onClick={() => input.current?.focus({ preventScroll: true })}
        className="min-h-0 flex-1 cursor-text overflow-y-auto overscroll-contain p-4 leading-relaxed md:p-5"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-1.5">
          <AnimatePresence initial={false}>
            {lines.map((l) => (
              <motion.div
                key={l.id}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={tone[l.kind]}
              >
                {l.kind === "in" && <span className="mr-2 text-accent">❯</span>}
                {l.content}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* The real <input> is invisible and covers the prompt line; the visible text + block cursor is drawn beside it. */}
        <div className="relative mt-1.5 flex items-center gap-2" hidden={!ready}>
          <span aria-hidden="true" className="text-accent">
            ❯
          </span>
          <span aria-hidden="true" className="min-w-0 whitespace-pre-wrap break-all text-fg">
            {value}
            {focused ? <Cursor className="h-4 w-[8px]" /> : <span className="inline-block h-4 w-[8px] border border-accent/60 align-middle" />}
          </span>
          <label htmlFor="terminal-input" className="sr-only">
            Terminal command
          </label>
          <input
            id="terminal-input"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={80}
            enterKeyHint="send"
            // 16px on small screens so iOS does not zoom the page when the input is focused.
            className="absolute inset-0 size-full bg-transparent text-base text-transparent caret-transparent opacity-0 outline-none md:text-[13px]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-line bg-ink-2/60 px-3 py-2.5">
        <span className="mr-1 text-[11px] text-dim">{suggestions.length ? "tab:" : "try:"}</span>
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              if (!ready) return;
              if (suggestions.length) setValue(c);
              else run(c);
              if (window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
            }}
            className="rounded border border-line px-2 py-1 text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-accent active:scale-95"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
