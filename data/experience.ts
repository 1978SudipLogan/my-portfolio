import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    company: "Magebytes Pvt. Ltd.",
    role: "Software Developer",
    period: "Feb 2026 — Present",
    location: "Noida, India",
    summary:
      "Building full-stack business software — a cold-storage WMS, a client portal and a B2B CRM — from database to dashboard.",
    achievements: [
      "Contributing to **Truck-it WMS**, a cold-storage Warehouse Management System for Pooja Logistics, developing core workflows including **Inward, GRN, Put-away, and Stock Management** using **Next.js, React, TypeScript, Node.js, and PostgreSQL**.",
      "Developing full-stack features, **REST APIs**, database operations, and secure authentication with **role-based access control**, invitation-based onboarding, **JWT, refresh tokens, and HTTP-only cookies**.",
      "Built a **Client Portal** using **Next.js 14, React, TypeScript, and MySQL**, implementing frontend interfaces, backend APIs, authentication, RBAC, and user approval workflows.",
      "Integrated **Xero OAuth 2.0 and Freshdesk APIs** for invoice and ticket synchronization, including token refresh, webhooks, pagination, rate-limit handling, and PDF retrieval.",
      "Developed the **ITQ Commerce B2B CRM** using **Next.js 15, React 19, TypeScript, and Tailwind CSS**, implementing CRM modules, **Kanban pipelines**, analytics dashboards, custom fields, RBAC, and audit logs.",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Node.js", "PostgreSQL", "MySQL", "Tailwind CSS", "JWT / RBAC", "Xero API", "Freshdesk API"],
  },
  {
    company: "Aitanaa (Client: Tata Consultancy Services)",
    role: "React Developer",
    period: "Sep 2024 — May 2025",
    location: "Noida, India",
    summary:
      "Built telecom configuration interfaces for Tata Consultancy Services (TCS) on the BSNL 4G project.",
    achievements: [
      "Developed and maintained **React.js-based telecom configuration interfaces** for **BSNL 4G**, supporting file uploads, timing monitoring, and configuration workflows.",
      "Built responsive dashboards and reusable React components using **React.js, JavaScript, HTML, and CSS** to support telecom operations.",
      "Implemented **Zustand for centralized state management**, improving application data flow and reducing unnecessary component-level state.",
      "Integrated frontend applications with **REST APIs**, optimizing API interactions and rendering logic for improved application performance.",
      "Collaborated with backend developers, QA testers, and TCS engineers to implement and refine UI workflows based on operational requirements.",
    ],
    stack: ["React.js", "JavaScript", "Zustand", "REST APIs", "HTML", "CSS"],
  },
];
