import type { TechCategory, TechNode } from "./types";
import { projects } from "./projects";
import { skillGroups } from "./skills";

/**
 * Technologies featured as nodes in the skills universe. `name` must match an item in data/skills.ts —
 * anything that is not in the skills data is skipped, so the universe can never show a skill that isn't listed.
 * `blurb` is a neutral one-line description of the technology itself.
 */
const featured: { name: string; label?: string; blurb: string }[] = [
  { name: "React.js", label: "React", blurb: "Component-based library for building interactive user interfaces." },
  { name: "Next.js", blurb: "React framework for routing, server rendering and full-stack apps." },
  { name: "JavaScript", blurb: "The language of the web, running in the browser and on the server." },
  { name: "TypeScript", blurb: "Typed JavaScript that catches mistakes before they ship." },
  { name: "Node.js", blurb: "JavaScript runtime for building servers and APIs." },
  { name: "Express.js", label: "Express", blurb: "Minimal web framework for Node.js APIs." },
  { name: "PostgreSQL", blurb: "Open-source relational database." },
  { name: "MongoDB", blurb: "Document database for flexible, JSON-like data." },
  { name: "Prisma ORM", label: "Prisma", blurb: "Type-safe database client and schema tooling." },
  { name: "Redis", blurb: "In-memory data store for caching and fast lookups." },
  { name: "Python", blurb: "General-purpose language for backends, scripting and AI work." },
  { name: "FastAPI", blurb: "Modern Python framework for typed, async APIs." },
  { name: "React Native", blurb: "Cross-platform mobile apps from a single React codebase." },
  { name: "Tailwind CSS", blurb: "Utility-first CSS framework." },
];

const groupCategory: Record<string, TechCategory> = {
  frontend: "Frontend",
  backend: "Backend",
  databases: "Database",
  mobile: "Mobile",
  ai: "AI / Tools",
  tooling: "AI / Tools",
};

/** "React.js" -> "react", "Prisma ORM" -> "prisma": lets skills items match project stack entries. */
const norm = (s: string) => s.toLowerCase().replace(/\.js$/, "").replace(/ orm$/, "").trim();

export const techNodes: TechNode[] = featured.flatMap((f) => {
  const group = skillGroups.find((g) => g.items.includes(f.name));
  if (!group) return [];
  return [
    {
      id: norm(f.name).replace(/[^a-z0-9]+/g, "-"),
      name: f.name,
      label: f.label ?? f.name,
      category: groupCategory[group.id] ?? "AI / Tools",
      blurb: f.blurb,
      projects: projects.filter((p) => p.stack.some((s) => norm(s) === norm(f.name))).map((p) => ({ slug: p.slug, title: p.title })),
    },
  ];
});

/** Filter options, only for categories that actually have nodes. */
export const techCategories: TechCategory[] = (["Frontend", "Backend", "Database", "Mobile", "AI / Tools"] as const).filter((c) =>
  techNodes.some((n) => n.category === c),
);
