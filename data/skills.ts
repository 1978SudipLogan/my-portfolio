import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive interfaces built from reusable, maintainable components.",
    icon: "code",
    items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Zustand", "TanStack Query", "Material UI", "shadcn/ui", "Bootstrap"],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Cross-platform apps for Android and iOS from a single codebase.",
    icon: "smartphone",
    items: ["React Native", "Cross-platform apps", "Mobile UI", "API integration"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "APIs and services that power the product behind the interface.",
    icon: "server",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT & RBAC", "OAuth 2.0", "MCP Servers", "Agentic AI"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational and document databases, modelled for the data at hand.",
    icon: "database",
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    id: "tooling",
    title: "Tools & DevOps",
    description: "Version control, Linux, and pipelines to get code into production.",
    icon: "cpu",
    items: ["Git", "GitHub", "Linux", "CI/CD Pipelines", "Deployment"],
  },
  {
    id: "approach",
    title: "Development Approach",
    description: "How I put the pieces together across the stack.",
    icon: "layers",
    items: [
      "Full-Stack Development",
      "Responsive Web Design",
      "API Integration",
      "Reusable Components",
      "Database Integration",
      "Cross-Platform",
    ],
  },
];

/** Short list shown in the scrolling marquee. */
export const marqueeTech: string[] = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Express.js",
];
