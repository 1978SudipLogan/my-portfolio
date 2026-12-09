import type { ReactNode } from "react";
import { experience } from "@/data/experience";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { activeSocials } from "@/data/socials";

/**
 * Local, predefined command handlers for the 404 terminal. Pure functions over static data:
 * nothing here runs a shell, reads the environment or touches the network.
 */
export type CommandContext = {
  /** Navigate within the app. */
  go: (href: string) => void;
  /** Toggle the background rain; returns the new state. */
  toggleMatrix: () => boolean;
};

export type Command = { help: string; run: (ctx: CommandContext) => ReactNode };

const link = "text-iris underline-offset-2 hover:underline";
const home = `/home/${personal.shortName.toLowerCase()}/portfolio`;

const tree = [
  "~/",
  "├── about.md",
  "├── skills.json",
  "├── experience.log",
  "├── contact.txt",
  "└── projects/",
  ...projects.map((p, i) => `    ${i === projects.length - 1 ? "└──" : "├──"} ${p.slug}/`),
].join("\n");

export const COMMANDS: Record<string, Command> = {
  help: {
    help: "list available commands",
    run: () => (
      <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5">
        {Object.entries(COMMANDS).map(([name, c]) => (
          <div key={name} className="contents">
            <span className="text-accent">{name}</span>
            <span className="text-muted">{c.help}</span>
          </div>
        ))}
      </div>
    ),
  },
  about: { help: "a short introduction", run: () => personal.about[0] },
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
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={link}>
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
      <ul className="space-y-0.5">
        {skillGroups.map((g) => (
          <li key={g.id}>
            <span className="text-accent">{g.id}</span>: {g.items.join(", ")}
          </li>
        ))}
      </ul>
    ),
  },
  experience: {
    help: "my career history",
    run: () => (
      <ul className="space-y-1">
        {experience.map((e) => (
          <li key={e.company + e.period}>
            <span className="text-accent">{e.role}</span> @ {e.company} <span className="text-dim">({e.period})</span>
          </li>
        ))}
      </ul>
    ),
  },
  contact: {
    help: "how to reach me",
    run: () => (
      <ul className="space-y-0.5">
        {personal.email && (
          <li>
            email:{" "}
            <a href={`mailto:${personal.email}`} className={link}>
              {personal.email}
            </a>
          </li>
        )}
        {personal.phone && <li>phone: {personal.phone}</li>}
        {activeSocials.map((s) => (
          <li key={s.label}>
            {s.label.toLowerCase()}:{" "}
            <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
              {s.handle}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
  resume: {
    help: "link to my resume",
    run: () =>
      personal.resumeUrl ? (
        <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className={link}>
          open resume.pdf
        </a>
      ) : (
        "resume: not available yet. Try 'contact' to ask for it."
      ),
  },
  home: {
    help: "go to the homepage",
    run: ({ go }) => {
      window.setTimeout(() => go("/"), 400);
      return "Redirecting to / …";
    },
  },
  clear: { help: "clear the screen", run: () => null },
  date: { help: "current browser date", run: () => new Date().toString() },
  whoami: { help: "who's behind this portfolio", run: () => `${personal.name} — ${personal.role} · ${personal.location}. ${personal.intro}` },
  ls: { help: "list files", run: () => <pre className="whitespace-pre font-mono">{tree}</pre> },
  pwd: { help: "print working directory", run: () => home },
  matrix: {
    help: "toggle the matrix rain",
    run: ({ toggleMatrix }) => (toggleMatrix() ? "Entering the matrix… type 'matrix' again to exit." : "Leaving the matrix."),
  },
};

export const COMMAND_NAMES = Object.keys(COMMANDS);
