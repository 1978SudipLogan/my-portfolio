"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { COMMANDS, COMMAND_NAMES, type CommandContext } from "./commands";

export type Line = { id: number; kind: "in" | "out" | "err" | "sys"; content: ReactNode };

const BOOT: { text: string; kind: Line["kind"]; at: number }[] = [
  { text: "SYSTEM INITIALIZED...", kind: "sys", at: 250 },
  { text: "ERROR: 404 — ROUTE NOT FOUND", kind: "err", at: 900 },
  { text: "Searching for requested resource...", kind: "sys", at: 1500 },
  { text: "RESOURCE NOT FOUND.", kind: "err", at: 2400 },
  { text: "Type 'help' to explore available commands.", kind: "out", at: 3000 },
];

/** Terminal state machine: boot sequence, command execution, history and Tab completion. */
export function useTerminal(ctx: CommandContext) {
  const reduced = useReducedMotion();
  const [log, setLog] = useState<Line[]>([]);
  const [step, setStep] = useState(0);
  const [showBoot, setShowBoot] = useState(true);
  const [value, setValue] = useState("");
  const nextId = useRef(0);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const ctxRef = useRef(ctx);
  useEffect(() => {
    ctxRef.current = ctx;
  });

  const push = useCallback((...items: Omit<Line, "id">[]) => {
    setLog((l) => [...l, ...items.map((i) => ({ ...i, id: nextId.current++ }))]);
  }, []);

  // Boot sequence: each timer reveals one more boot line. Cleared on unmount; reduced motion shows it all at once.
  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(() => setStep(BOOT.length), 0);
      return () => window.clearTimeout(t);
    }
    const timers = BOOT.map((b, i) => window.setTimeout(() => setStep(i + 1), b.at));
    return () => timers.forEach(window.clearTimeout);
  }, [reduced]);

  const ready = step >= BOOT.length;
  const lines: Line[] = showBoot ? [...BOOT.slice(0, step).map((b, i) => ({ id: -1 - i, kind: b.kind, content: b.text })), ...log] : log;

  const run = useCallback(
    (raw: string) => {
      const text = raw.trim().replace(/\s+/g, " ");
      if (!text) return;
      history.current.unshift(text);
      cursor.current = -1;
      const name = text.split(" ")[0].toLowerCase();
      if (name === "clear") {
        setLog([]);
        setShowBoot(false);
        return;
      }
      const command = Object.hasOwn(COMMANDS, name) ? COMMANDS[name] : null;
      if (command) push({ kind: "in", content: text }, { kind: "out", content: command.run(ctxRef.current) });
      else push({ kind: "in", content: text }, { kind: "err", content: `command not found: ${name.slice(0, 40)}. Type 'help' for a list.` });
    },
    [push],
  );

  const submit = () => {
    run(value);
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const h = history.current;
      if (!h.length) return;
      cursor.current = Math.max(-1, Math.min(h.length - 1, cursor.current + (e.key === "ArrowUp" ? 1 : -1)));
      setValue(cursor.current === -1 ? "" : h[cursor.current]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const prefix = value.trim().toLowerCase();
      if (!prefix) return;
      const matches = COMMAND_NAMES.filter((n) => n.startsWith(prefix));
      if (matches.length === 1) setValue(matches[0]);
      else if (matches.length > 1) push({ kind: "out", content: matches.join("   ") });
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLog([]);
      setShowBoot(false);
    }
  };

  return { lines, value, setValue, ready, run, onKeyDown };
}
