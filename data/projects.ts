import type { Project } from "./types";

/** Covers are generated artwork (see components/ui/ProjectArt.tsx), so no image assets are required. */
export const projects: Project[] = [
  {
    slug: "talkly",
    title: "Talkly",
    tagline: "Real-time voice & chat platform",
    description:
      "Talkly connects users with listeners through one-to-one voice calls and text chats, with listener discovery, a credit-based payment system, and an anonymous confession space for sharing thoughts without revealing identity.",
    category: "Full-Stack",
    year: "2026",
    role: "Full-Stack Developer — frontend, backend data operations, real-time voice, payments and media management.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "LiveKit", "Razorpay", "Cloudinary"],
    highlights: [
      "One-to-one voice calls and text chats between users and listeners",
      "Listener discovery with search and filters by language, interests, availability, ratings and conversation preferences",
      "LiveKit integration for real-time voice and call management",
      "Credit-based monetization with Razorpay for paid calls and chat sessions",
      "Anonymous confessions, storytelling and community engagement features",
      "PostgreSQL + Prisma ORM data layer with Cloudinary media and audio management",
    ],
    palette: ["#22d3ee", "#3b82f6"],
    motif: "orbs",
    image: "/projects/talkly.png",
    liveUrl: "https://talkly-application.onrender.com/",
    featured: true,
  },
  {
    slug: "home-nest",
    title: "homeNest",
    tagline: "Full-stack real estate marketplace",
    description:
      "A MERN real estate marketplace built on a modular controller-service-repository architecture across 14+ domains — property listings, authentication, inquiries, subscriptions, social features and admin.",
    category: "Full-Stack",
    role: "Architected and built the full stack — API architecture, authentication & RBAC, search indexing and the React frontend.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "JWT / RBAC", "REST APIs"],
    highlights: [
      "Controller-service-repository architecture across 14+ domains",
      "JWT auth with HTTP-only cookies and RBAC for Buyer, Seller, Agent and Admin roles",
      "MongoDB compound, text and single-field indexes for multi-filter property search",
      "Subscription-based listing plans",
      "News feed, follow system and notifications",
      "Map-based discovery, search history, saved properties and PDF brochure exports",
    ],
    palette: ["#34d399", "#3b82f6"],
    motif: "grid",
    image: "/projects/home-nest.png",
    liveUrl: "https://home-nest-real-estate.vercel.app/",
    featured: true,
  },
];

export const projectCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as const;
