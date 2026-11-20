"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { experience } from "@/data/experience";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { activeSocials } from "@/data/socials";
import { showToast, triggerMatrix } from "@/lib/easter";
import { TerminalBar } from "./TerminalBar";

type Line = { id: number; kind: "in" | "out" | "err"; content: ReactNode };

const FILES: Record<string, string> = {
  "about.md": personal.about.join("\n\n"),
  "skills.json": JSON.stringify(Object.fromEntries(skillGroups.map((g) => [g.id, g.items])), null, 2),
  "education.txt": `${personal.education.degree}\n${personal.education.school}, ${personal.education.location}\n${personal.education.period} · ${personal.education.grade}`,
};

const COMMANDS: Record<string, { help: string; run: (args: string[]) => ReactNode | null }> = {
  help: {
    help: "list available commands",
    run: () => (
      <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
        {Object.entries(COMMANDS).map(([k, v]) => (
          <div key={k} className="contents">
            <span className="text-accent">{k}</span>
            <span className="text-muted">{v.help}</span>
          </div>
        ))}
      </div>
    ),
  },
  whoami: { help: "who's behind this portfolio", run: () => `${personal.name} — ${personal.role} · ${personal.location}` },
  about: { help: "the short version", run: () => personal.intro },
  experience: {
    help: "where I've worked",
    run: () => (
      <ul>
        {experience.map((e) => (
          <li key={e.company}>
            <span className="text-accent">{e.role}</span> @ {e.company} <span className="text-dim">({e.period})</span>
          </li>
        ))}
      </ul>
    ),
  },
  projects: {
    help: "things I've built",
    run: () => (
      <ul className="space-y-1">
        {projects.map((p) => (
          <li key={p.slug}>
            <span className="text-accent">{p.title}</span> — {p.tagline}
            {p.liveUrl && (
              <>
                {" "}
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-iris underline-offset-2 hover:underline">
                  [live]
                </a>
              </>
            )}
          </li>
        ))}
      </ul>
    ),
  },
  skills: {
    help: "my stack, grouped",
    run: () => (
      <ul>
        {skillGroups.map((g) => (
          <li key={g.id}>
            <span className="text-accent">{g.id}</span>: {g.items.join(", ")}
          </li>
        ))}
      </ul>
    ),
  },
  education: { help: "where I studied", run: () => FILES["education.txt"] },
  contact: {
    help: "how to reach me",
    run: () => (
      <ul>
        {personal.email && (
          <li>
            email: <a href={`mailto:${personal.email}`} className="text-iris hover:underline">{personal.email}</a>
          </li>
        )}
        {personal.phone && <li>phone: {personal.phone}</li>}
        {activeSocials.map((s) => (
          <li key={s.label}>
            {s.label.toLowerCase()}:{" "}
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-iris hover:underline">
              {s.handle}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
  ls: { help: "list files", run: () => Object.keys(FILES).join("   ") },
  cat: {
    help: "print a file, e.g. cat about.md",
    run: ([f]) => (f && FILES[f] ? <pre className="whitespace-pre-wrap font-mono">{FILES[f]}</pre> : `cat: ${f ?? "<file>"}: No such file. Try 'ls'.`),
  },
  "sudo hire-me": {
    help: "you know you want to",
    run: () => {
      window.setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 900);
      showToast({ title: "Achievement unlocked", text: "sudo hire-me — permission granted. See you in the inbox!" });
      return "[sudo] access granted ✔  Redirecting to #contact…";
    },
  },
  matrix: {
    help: "follow the white rabbit",
    run: () => {
      triggerMatrix();
      return "Entering the matrix… (Esc to exit)";
    },
  },
  coffee: { help: "refuel the developer", run: () => "☕ Brewing… done. Productivity +10%." },
  date: { help: "current date & time", run: () => new Date().toString() },
  clear: { help: "clear the screen", run: () => null },
};

const SUGGESTED = ["help", "whoami", "projects", "skills", "sudo hire-me"];
const NAMES = Object.keys(COMMANDS);

const greeting: Line[] = [
  { id: 0, kind: "out", content: <>Welcome to {personal.shortName.toLowerCase()}-os v2.0 — type <span className="text-accent">help</span> to get started.</> },
];

/** A small working terminal: history (↑/↓), Tab completion, and a few easter eggs. */
export function Terminal() {
  const [lines, setLines] = useState<Line[]>(greeting);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const nextId = useRef(1);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().replace(/\s+/g, " ");
    if (!cmd) return;
    history.current.unshift(cmd);
    cursor.current = -1;
    const lower = cmd.toLowerCase();
    if (lower === "clear") {
      setLines([]);
      return;
    }
    const [head, ...args] = cmd.split(" ");
    const key = COMMANDS[lower] ? lower : COMMANDS[head.toLowerCase()] ? head.toLowerCase() : null;
    let out: ReactNode;
    let kind: Line["kind"] = "out";
    if (key) out = COMMANDS[key].run(key === lower ? [] : args);
    else if (lower.startsWith("rm -rf")) out = "Nice try. This portfolio is protected by good backups. 🙂";
    else if (lower === "exit") out = "There is no exit. Only more features. Try 'help'.";
    else if (lower.startsWith("sudo")) out = "Nice try — the only sudo command here is 'sudo hire-me'.";
    else {
      kind = "err";
      out = `command not found: ${head}. Type 'help' for a list.`;
    }
    const id = nextId.current;
    nextId.current += 2;
    setLines((l) => [...l, { id, kind: "in", content: cmd }, { id: id + 1, kind, content: out }]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(value);
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const h = history.current;
      if (!h.length) return;
      cursor.current = Math.max(-1, Math.min(h.length - 1, cursor.current + (e.key === "ArrowUp" ? 1 : -1)));
      setValue(cursor.current === -1 ? "" : h[cursor.current]);
    } else if (e.key === "Tab" && value.trim()) {
      const match = NAMES.find((n) => n.startsWith(value.trim().toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="beam glow-hover flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ink/90 focus-within:border-accent/50 font-mono text-[13px] shadow-[0_0_60px_-30px_rgb(0_255_136/0.5)]">
      <TerminalBar path={`${personal.shortName.toLowerCase()}@portfolio: ~`} />
      <div
        ref={screen}
        onClick={() => input.current?.focus({ preventScroll: true })}
        className="h-72 flex-1 cursor-text overflow-y-auto overscroll-contain p-4 leading-relaxed md:h-80"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-1.5">
          {lines.map((l) => (
            <div key={l.id} className={l.kind === "in" ? "text-fg" : l.kind === "err" ? "text-[#ff8a80]" : "text-fg/75"}>
              {l.kind === "in" && <span className="mr-2 text-accent">❯</span>}
              {l.content}
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit} className="mt-1.5 flex items-center gap-2">
          <span aria-hidden="true" className="text-accent">
            ❯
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
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="type a command…"
            className="min-w-0 flex-1 bg-transparent text-base text-fg caret-accent outline-none placeholder:text-dim focus-visible:outline-none md:text-[13px]"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-line bg-ink-2/60 px-3 py-2.5">
        <span className="mr-1 self-center text-[11px] text-dim">try:</span>
        {SUGGESTED.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              run(c);
              // Refocus for keyboard users on desktop; avoid popping the on-screen keyboard on touch.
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
