export type PersonalInfo = {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  about: string[];
  location: string;
  availability: string;
  available: boolean;
  /** Leave empty until a real address is supplied. UI hides email actions when empty. */
  email: string;
  /** Display format, e.g. "+91 79799 12877". Leave empty to hide call actions. */
  phone: string;
  /** Profile photo in /public. */
  photo: string;
  /** International format, digits only (e.g. "9779800000000"). Leave empty until supplied. */
  whatsapp: string;
  resumeUrl: string;
  copyrightYear: string;
  stats: { value: string; label: string }[];
  /** Current position, shown in the hero and profile card. */
  current: { role: string; company: string };
  /** Work arrangements offered, shown in the profile card. */
  workPreference: string;
  /** Short "what I bring" strengths shown under the About section. */
  strengths: { icon: "layers" | "smartphone" | "building" | "rocket"; title: string; text: string }[];
  /** Technologies highlighted in the hero. */
  heroStack: string[];
  /** Headline numbers shown in the hero; `value` animates up from 0, `decimals` sets precision. */
  heroStats: { value: number; decimals?: number; suffix: string; label: string }[];
  education: { degree: string; school: string; period: string; location: string; grade: string };
  /** Milestones for the About timeline, oldest first. */
  journey: { when: string; title: string; text: string; icon: "graduation" | "award" | "briefcase" | "rocket" | "sparkles" }[];
  /** How I approach building software: short, ordered steps. */
  approach: { title: string; text: string; icon: "search" | "database" | "code" | "rocket" }[];
};

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  icon: "code" | "smartphone" | "server" | "database" | "layers" | "cpu";
  items: string[];
};

export type TechCategory = "Frontend" | "Backend" | "Database" | "Mobile" | "AI / Tools";

/** A technology shown as a node in the skills universe. Built from skillGroups + projects, never hand-duplicated. */
export type TechNode = {
  id: string;
  /** Exact item string from data/skills.ts. */
  name: string;
  label: string;
  category: TechCategory;
  blurb: string;
  projects: { slug: string; title: string }[];
};

export type ProjectCategory = "Full-Stack" | "Web App" | "Mobile App";

/** Optional filter areas. Tag a project in data/projects.ts and a matching filter appears automatically. */
export type ProjectArea = "Frontend" | "Backend" | "AI / MCP" | "Mobile";

export type ProjectDiagram = { src: string; alt: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year?: string;
  role: string;
  stack: string[];
  highlights: string[];
  /** Optional case-study content. Each section in the detail view renders only when present. */
  problem?: string;
  solution?: string;
  challenges?: string[];
  learned?: string[];
  /** Architecture / workflow images in /public. */
  architecture?: ProjectDiagram[];
  /** Extra filter areas besides `category`. */
  areas?: ProjectArea[];
  /** Two CSS colors used to paint the generated project artwork. */
  palette: [string, string];
  /** Visual motif drawn for the project's cover. */
  motif: "rings" | "grid" | "waves" | "orbs" | "bars" | "prism";
  /** Screenshot in /public. Falls back to the generated artwork when absent. */
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
};

export type Experience = {
  /** Slugs from data/projects.ts that were built during this role. Add only where it is true. */
  projectSlugs?: string[];
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stack: string[];
};

export type Service = {
  title: string;
  description: string;
  icon: "monitor" | "smartphone" | "layers" | "server" | "rocket";
  deliverables: string[];
};

export type SocialLink = {
  label: string;
  /** Leave empty until supplied; empty links are not rendered. */
  href: string;
  icon: "github" | "linkedin" | "x" | "dribbble" | "instagram";
  handle: string;
};
