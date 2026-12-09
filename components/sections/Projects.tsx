"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./projects/ProjectCard";
import { ProjectDetail } from "./projects/ProjectDetail";
import { ProjectFilters } from "./projects/ProjectFilters";

const matches = (p: Project, f: string) => f === "All" || p.category === f || (p.areas as readonly string[] | undefined)?.includes(f);

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  // Filter options come straight from project data (category + optional areas).
  const options = useMemo(
    () => ["All", ...Array.from(new Set(projects.flatMap((p) => [p.category, ...(p.areas ?? [])])))],
    [],
  );
  const visible = projects.filter((p) => matches(p, filter));

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 py-28 md:px-6 md:py-36">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Products I&apos;ve <Accent>built.</Accent>
            </>
          }
          description="Full-stack applications that are live in production. Open any card for features, stack and links."
        />
        <ProjectFilters options={options} value={filter} onChange={setFilter} />
      </div>

      {options.length > 2 && (
        <p aria-live="polite" className="-mt-10 mb-6 font-mono text-xs uppercase tracking-[0.2em] text-dim">
          {visible.length} / {projects.length} projects
        </p>
      )}

      <motion.ul layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              wide={visible.length % 2 === 1 && i === 0}
              onOpen={() => {
                setSelected(p);
                setOpen(true);
              }}
            />
          ))}
        </AnimatePresence>
      </motion.ul>

      <ProjectDetail project={selected} open={open} onClose={() => setOpen(false)} onExited={() => setSelected(null)} />
    </section>
  );
}
