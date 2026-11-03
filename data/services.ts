import type { Service } from "./types";

export const services: Service[] = [
  {
    title: "Web Application Development",
    description: "Responsive, modern, and scalable web applications built with React.js, Next.js, and TypeScript.",
    icon: "monitor",
    deliverables: ["React / Next.js", "TypeScript", "Responsive UI"],
  },
  {
    title: "Mobile Application Development",
    description: "Cross-platform Android and iOS applications built with React Native.",
    icon: "smartphone",
    deliverables: ["React Native", "Android & iOS", "API integration"],
  },
  {
    title: "Full-Stack Development",
    description: "Complete solutions with frontend interfaces, backend services, REST APIs, and database integration.",
    icon: "layers",
    deliverables: ["Frontend + backend", "REST APIs", "Database design"],
  },
  {
    title: "Backend & API Development",
    description: "REST APIs, backend services, and database-driven applications using Node.js and NestJS.",
    icon: "server",
    deliverables: ["Node.js / NestJS", "REST APIs", "MongoDB · MySQL · PostgreSQL"],
  },
  {
    title: "MVP & Startup Development",
    description: "Helping startups and businesses turn ideas into functional digital products and MVPs.",
    icon: "rocket",
    deliverables: ["Idea to MVP", "Deployment", "Iteration support"],
  },
];
