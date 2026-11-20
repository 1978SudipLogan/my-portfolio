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
    { value: "2+", label: "Years shipping production code" },
    { value: "10+", label: "Projects completed, WMS to CRM" },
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
  heroStats: [
    { value: 2, suffix: "+", label: "Years experience" },
    { value: 10, suffix: "+", label: "Projects completed" },
    { value: 5000, suffix: "+", label: "Hours worked" },
  ],
  journey: [
    {
      when: "2019",
      title: "Started B.Tech in ECE",
      text: "Electronics & Communication Engineering at National Institute of Science & Technology, Berhampur.",
      icon: "graduation",
    },
    { when: "2023", title: "Graduated · 8.6 CGPA", text: "Finished my B.Tech and went all-in on software engineering.", icon: "award" },
    {
      when: "Sep 2024",
      title: "React Developer @ Aitanaa",
      text: "Telecom configuration interfaces for Tata Consultancy Services on the BSNL 4G project.",
      icon: "briefcase",
    },
    {
      when: "Feb 2026",
      title: "Software Developer @ Magebytes",
      text: "Full-stack business software: a cold-storage WMS, a client portal and a B2B CRM.",
      icon: "briefcase",
    },
    {
      when: "Oct 2026",
      title: "Launched Talkly",
      text: "A real-time voice & chat platform with LiveKit calls and Razorpay credits.",
      icon: "rocket",
    },
    {
      when: "Now",
      title: "Building with AI",
      text: "LLMs, the Anthropic Claude API and MCP servers that connect assistants to real business data.",
      icon: "sparkles",
    },
  ],
  approach: [
    { title: "Understand", text: "Start with the problem, the users and the data — before writing any code.", icon: "search" },
    { title: "Model", text: "Design the schema, API contracts and roles & permissions up front.", icon: "database" },
    { title: "Build", text: "Ship in small, reusable pieces — UI and API together, typed end to end.", icon: "code" },
    { title: "Ship & refine", text: "Deploy early, watch how it's used, and keep iterating.", icon: "rocket" },
  ],
  education: {
    degree: "B.Tech, Electronics & Communication Engineering",
    school: "National Institute of Science & Technology",
    period: "2019 — 2023",
    location: "Berhampur, Odisha",
    grade: "8.6 CGPA",
  },
};
