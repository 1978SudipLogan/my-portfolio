import type { PersonalInfo } from "./types";

export const personal: PersonalInfo = {
  name: "Sudip Kumar",
  shortName: "Sudip",
  role: "Full-Stack Software Engineer",
  headline: "I turn ideas into",
  headlineAccent: "products that scale.",
  intro:
    "Software engineer building fast, reliable full-stack applications with Next.js, React, TypeScript, Node.js and PostgreSQL — from the first wireframe to a live deployment.",
  about: [
    "I'm a software engineer who ships. I've built production software across the whole stack — from enterprise React interfaces for Tata Consultancy Services on the BSNL 4G project, to a cold-storage warehouse management system, a client portal, a B2B CRM, and real-time voice and payment platforms I've designed and launched myself.",
    "I own features end to end: clean, reusable UI in React and Next.js, cross-platform mobile apps in React Native, and the APIs, auth, databases and integrations behind them with Node.js, NestJS, Prisma, PostgreSQL, MongoDB and Redis. Lately I'm also building with LLMs — the Claude API and MCP servers that let AI assistants work with real business data.",
    "Today I'm a Software Developer at Magebytes Pvt. Ltd. in Noida, and I take on select freelance projects for founders and businesses who need a dependable engineer to turn an idea into a working product.",
  ],
  location: "Noida, India",
  availability: "Available for freelance projects",
  available: true,
  email: "78sudipsunny@gmail.com",
  phone: "+91 79799 12877",
  photo: "/sudip.jpg",
  whatsapp: "",
  resumeUrl: "",
  copyrightYear: "2026",
  current: { role: "Software Developer", company: "Magebytes Pvt. Ltd." },
  workPreference: "Full-time · Freelance · Remote",
  stats: [
    { value: "1.5+", label: "Years shipping production code" },
    { value: "5", label: "Production apps built, WMS to CRM" },
    { value: "2", label: "Full-stack products live" },
    { value: "8.6", label: "CGPA, B.Tech in ECE" },
  ],
  strengths: [
    {
      icon: "layers",
      title: "End-to-end ownership",
      text: "Frontend, backend, database and deployment — one developer, no hand-off gaps.",
    },
    {
      icon: "smartphone",
      title: "Web & mobile",
      text: "React and Next.js on the web, React Native for Android and iOS, sharing one mindset.",
    },
    {
      icon: "building",
      title: "Enterprise-tested",
      text: "Delivered features for TCS on the BSNL 4G project inside a large, structured team.",
    },
    {
      icon: "rocket",
      title: "Product-minded",
      text: "Real-time calls, payments, WMS and CRM workflows built and launched — I think in shipped features.",
    },
  ],
  heroStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "React Native"],
  education: {
    degree: "B.Tech, Electronics & Communication Engineering",
    school: "National Institute of Science & Technology",
    period: "2019 — 2023",
    location: "Berhampur, Odisha",
    grade: "8.6 CGPA",
  },
};
