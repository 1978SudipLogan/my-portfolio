import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    company: "Magebytes Pvt. Ltd.",
    role: "Software Developer",
    period: "Jan 2026 — Present",
    location: "India",
    summary:
      "Building full-stack business applications — a client portal, a B2B CRM and AI-ready MCP integrations — from database to dashboard.",
    achievements: [
      "Built and delivered a full-stack **Client Portal** using **Next.js 14, React, TypeScript, and MySQL**, implementing frontend interfaces, server-side APIs, database operations, and core business workflows.",
      "Designed and implemented **JWT-based authentication and Role-Based Access Control (RBAC)** with HTTP-only cookies, bcrypt password hashing, protected routes, session management, and user approval workflows.",
      "Integrated **Xero OAuth 2.0 and Freshdesk REST APIs** for invoice and ticket management, implementing automated synchronization, token refresh, webhooks, pagination, rate-limit handling, and PDF invoice retrieval.",
      "Developed responsive dashboards and data-driven interfaces using **Tailwind CSS and Zustand**, featuring searchable and filterable tables, server-side pagination, inline editing, reusable components, and role-based navigation.",
      "Contributed to the development of an **ITQ Commerce B2B CRM** using **Next.js 15, React 19, TypeScript, and Tailwind CSS**, covering Contacts, Companies, Deals, Campaigns, Ideas, Reporting, and Activity Management.",
      "Implemented advanced CRM capabilities, including **drag-and-drop Deals Kanban pipelines using dnd-kit**, analytics dashboards, dynamic custom fields, RBAC permissions, audit logs, and token-based user onboarding.",
      "Developed reusable frontend architecture using **TanStack Query, Zustand, shared form patterns, data tables, dialogs, and server-state caching**, improving consistency and maintainability across feature modules.",
      "Worked on **Agentic AI and MCP Server development**, building MCP-based integrations and tools that enable AI assistants to interact with structured product catalog data and business functionalities.",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "MySQL", "Tailwind CSS", "Zustand", "TanStack Query", "JWT / RBAC", "Xero API", "Freshdesk API", "MCP"],
  },
  {
    company: "Aitanaa (Client: Tata Consultancy Services)",
    role: "React Developer",
    period: "Sep 2024 — Aug 2025",
    location: "Noida, India",
    summary:
      "Built telecom configuration interfaces for Tata Consultancy Services (TCS) on the BSNL 4G project.",
    achievements: [
      "Developed and maintained **React.js-based telecom configuration interfaces** for the **BSNL 4G project**, supporting file uploads, timing monitoring, and configuration workflows.",
      "Built responsive dashboards and reusable React components using **React.js, JavaScript, HTML, and CSS** to support telecom operations.",
      "Implemented **Zustand for centralized state management**, improving application data flow and reducing unnecessary component-level state.",
      "Integrated frontend applications with **REST APIs**, optimizing API interactions and rendering logic for improved application performance.",
      "Collaborated with backend developers, QA testers, and TCS engineers to implement and refine UI workflows based on operational requirements.",
    ],
    stack: ["React.js", "JavaScript", "Zustand", "REST APIs", "HTML", "CSS"],
  },
  {
    company: "FixityEDX",
    role: "Java Full-Stack Developer",
    period: "May 2024 — Aug 2024",
    summary: "Built full-stack applications with Java and Spring Boot, laying a strong backend foundation.",
    achievements: [
      "Developed backend functionality and REST APIs",
      "Implemented database operations and followed team development workflows",
      "Gained hands-on experience with Java backend architecture",
    ],
    stack: ["Java", "Spring Boot", "REST APIs", "SQL"],
  },
];
