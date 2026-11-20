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

export type ProjectCategory = "Full-Stack" | "Web App" | "Mobile App";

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
