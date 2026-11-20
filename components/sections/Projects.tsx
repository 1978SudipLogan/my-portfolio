"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { projectCategories, projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { TerminalBar } from "@/components/ui/TerminalBar";

type Category = (typeof projectCategories)[number];

function ProjectCard({ project, index, wide, onOpen }: { project: Project; index: number; wide: boolean; onOpen: () => void }) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotX = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 160, damping: 18 });
  const rotY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 160, damping: 18 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(520px circle at ${gx} ${gy}, rgb(0 255 136 / 0.10), transparent 50%)`;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className={wide ? "md:col-span-2" : ""}
      style={{ perspective: 1200 }}
    >
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        data-beam={project.featured ? "always" : undefined}
        className="beam glow-hover group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface/80 has-[:focus-visible]:border-accent/60"
      >
        {!reduced && (
          <motion.span
            aria-hidden="true"
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100"
          />
        )}
        <TerminalBar path={`~/projects/${project.slug}`} />
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.2, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`relative overflow-hidden ${wide ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"}`}
        >
          <ProjectCover
            project={project}
            sizes={wide ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 1152px) 542px, (min-width: 768px) 50vw, 100vw"}
            className="absolute inset-0 size-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/5 to-transparent" />
          <div className="absolute left-5 top-5 flex gap-2">
            {project.featured && (
              <span className="rounded-md border border-accent/30 bg-ink/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent backdrop-blur">
                Featured
              </span>
            )}
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-mint/30 bg-ink/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mint backdrop-blur">
                <span className="size-1.5 rounded-full bg-mint" /> Live
              </span>
            )}
          </div>
          <span
            aria-hidden="true"
            className="absolute right-5 top-3 select-none font-display text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgb(0_255_136/0.35)] md:text-7xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* Hover peek: key highlights slide up over the screenshot (pointer devices only; full list is in the dialog). */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-gradient-to-t from-ink via-ink/95 to-ink/0 px-6 pb-5 pt-12 transition-transform duration-500 ease-out-expo group-hover:translate-y-0 [@media(hover:hover)]:block"
          >
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{"// highlights"}</p>
            <ul className="space-y-1.5">
              {project.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-2 text-sm text-fg/85">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-mint" />
                  <span className="line-clamp-1">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/80">
            {project.category}
            {project.year && ` · ${project.year}`}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">{project.title}</h3>
          <p className="mt-1.5 text-muted">{project.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((t) => (
              <li
                key={t}
                className="relative z-10 rounded-md border border-line bg-ink/50 px-2.5 py-1 font-mono text-[11px] text-fg/75 transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                {t}
              </li>
            ))}
            {project.stack.length > 4 && (
              <li className="rounded-md px-1.5 py-1 font-mono text-[11px] text-dim">+{project.stack.length - 4} more</li>
            )}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
            {/* Stretched button: the whole card opens the details dialog. */}
            <button
              type="button"
              onClick={onOpen}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-4 py-2 text-sm font-medium transition-colors outline-none group-hover:text-accent after:absolute after:inset-0 after:content-[''] group-hover:border-fg/40"
            >
              View details <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink shadow-[0_0_20px_-8px_rgb(0_255_136/0.7)] transition-colors hover:bg-accent-soft"
              >
                Live site <ExternalLink className="size-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                className="relative z-10 grid size-9 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <BrandIcon icon="github" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.li>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
    // Keep the page behind the dialog from scrolling.
    document.documentElement.style.overflow = project ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[92dvh] w-[min(920px,calc(100vw-1.5rem))] overflow-y-auto rounded-xl border border-line-strong bg-ink-2 p-0 text-fg shadow-[0_0_60px_-20px_rgb(0_255_136/0.35)] backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <AnimatePresence>
        {project && (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TerminalBar path={`~/projects/${project.slug}`} className="pr-16" />
            <div className="relative aspect-[16/8] overflow-hidden">
              <ProjectCover project={project} sizes="(min-width: 960px) 920px, 100vw" className="absolute inset-0 size-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid size-10 place-items-center rounded-md border border-line-strong bg-ink/70 backdrop-blur transition-colors hover:bg-ink"
                aria-label="Close case study"
                autoFocus
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="grid gap-10 p-6 md:grid-cols-5 md:p-10">
              <div className="md:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {project.category}
                  {project.year && ` · ${project.year}`}
                </p>
                <h3 id="project-dialog-title" className="mt-3 font-display text-4xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{project.description}</p>
                <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-dim">Highlights</h4>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-fg/85">
                      <Check className="mt-1 size-4 shrink-0 text-mint" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
              <aside className="space-y-6 md:col-span-2 md:border-l md:border-line md:pl-8">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-dim">Role</h4>
                  <p className="mt-2">{project.role}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-dim">Stack</h4>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((t) => (
                      <li key={t} className="rounded-md border border-line bg-ink/50 px-2.5 py-1 font-mono text-[11px] text-fg/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                {(project.liveUrl || project.repoUrl) && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                      >
                        Visit live site <ExternalLink className="size-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-4 py-2 text-sm transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        <BrandIcon icon="github" /> Source
                      </a>
                    )}
                  </div>
                )}
              </aside>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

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
        {projectCategories.length > 2 && (
        <div role="group" aria-label="Filter projects" className="-mt-6 mb-14 flex flex-wrap gap-2 md:mb-20 md:mt-0 md:justify-end">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`relative rounded-md border px-4 py-2 text-sm transition-colors ${
                filter === c ? "border-transparent text-ink" : "border-line text-muted hover:text-fg"
              }`}
            >
              {filter === c && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-md bg-accent" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        )}
      </div>

      <motion.ul layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              wide={visible.length % 2 === 1 && i === 0}
              onOpen={() => setSelected(p)}
            />
          ))}
        </AnimatePresence>
      </motion.ul>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
