import type { Project } from "./types";

/** Covers are generated artwork (see components/ui/ProjectArt.tsx), so no image assets are required. */
export const projects: Project[] = [
  {
    slug: "talkly",
    title: "Talkly",
    tagline: "Voice, chat & anonymous confession platform",
    description:
      "Talkly connects people with listeners through real-time voice calls and chat. It gives users a space to express themselves, connect with others, and share their thoughts through anonymous confessions.",
    category: "Full-Stack",
    role: "Full-Stack Developer — frontend, backend services, API integrations, database operations, real-time communication and payments.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "LiveKit", "Razorpay", "Cloudinary", "REST APIs"],
    highlights: [
      "Real-time voice calling between users and listeners",
      "Chat system for direct user–listener communication",
      "Anonymous confessions to share thoughts privately",
      "Separate user and listener dashboards",
      "Razorpay payment integration for monetized services",
      "Notifications for relevant calls and messages",
      "Cloudinary media and audio uploads",
    ],
    palette: ["#22d3ee", "#3b82f6"],
    motif: "orbs",
    image: "/projects/talkly.png",
    liveUrl: "https://talkly-application.onrender.com/",
    featured: true,
  },
  {
    slug: "home-nest",
    title: "Home Nest",
    tagline: "Real estate property discovery platform",
    description:
      "A real estate platform that helps users discover, search, and explore properties through an intuitive interface — browse listings, apply search filters, view recommended properties, and open detailed property information.",
    category: "Full-Stack",
    role: "Built responsive discovery interfaces, integrated property APIs, implemented search and URL-based filters, and developed reusable React components.",
    stack: ["React.js", "JavaScript", "Tailwind CSS", "React Router", "REST APIs"],
    highlights: [
      "Property listings with key information and images",
      "Advanced search by location and other filters",
      "Recommended property suggestions",
      "Detailed pages for individual properties",
      "Search state kept in URL query parameters",
      "API integration with backend property services",
    ],
    palette: ["#34d399", "#3b82f6"],
    motif: "grid",
    image: "/projects/home-nest.png",
    liveUrl: "https://home-nest-real-estate.vercel.app/",
    featured: true,
  },
];

export const projectCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as const;
