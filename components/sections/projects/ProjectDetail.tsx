"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import type { Project } from "@/data/types";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { TerminalBar } from "@/components/ui/TerminalBar";

type Props = {
  /** Project being shown; stays set until the exit animation has finished. */
  project: Project | null;
  /** False while the exit animation plays. */
  open: boolean;
  onClose: () => void;
  onExited: () => void;
};

function Label({ children }: { children: ReactNode }) {
  return <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-dim">{children}</h4>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((h) => (
        <li key={h} className="flex gap-3 text-fg/85">
          <Check className="mt-1 size-4 shrink-0 text-mint" /> {h}
        </li>
      ))}
    </ul>
  );
}

/** Immersive case-study dialog. Sections beyond overview/highlights render only when the project data has them. */
export function ProjectDetail({ project, open, onClose, onExited }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const mounted = project !== null;

  useEffect(() => {
    const d = ref.current;
    if (d && mounted && !d.open) d.showModal();
  }, [mounted]);

  // Keep the page behind the dialog from scrolling while it is mounted.
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mounted]);

  const t = { duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <dialog
      ref={ref}
      // Esc: run our exit animation instead of the instant native close.
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[94dvh] w-[min(1040px,calc(100vw-1rem))] overflow-y-auto overscroll-contain rounded-xl border border-line-strong bg-ink-2 p-0 text-fg shadow-[0_0_80px_-20px_rgb(0_255_136/0.35)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {project && (
        <motion.article
          key={project.slug}
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
          transition={t}
          onAnimationComplete={() => {
            if (open) return;
            ref.current?.close();
            onExited();
          }}
        >
          <TerminalBar path={`~/projects/${project.slug}`} className="pr-16" />
          <div className="relative aspect-[16/8] overflow-hidden">
            <ProjectCover project={project} sizes="(min-width: 1040px) 1040px, 100vw" className="absolute inset-0 size-full" />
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
            <div className="space-y-10 md:col-span-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {project.category}
                  {project.year && ` · ${project.year}`}
                </p>
                <h3 id="project-dialog-title" className="mt-3 font-display text-4xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{project.description}</p>
              </div>

              {project.problem && (
                <section>
                  <Label>Problem</Label>
                  <p className="mt-3 leading-relaxed text-fg/85">{project.problem}</p>
                </section>
              )}
              {project.solution && (
                <section>
                  <Label>Solution</Label>
                  <p className="mt-3 leading-relaxed text-fg/85">{project.solution}</p>
                </section>
              )}
              <section>
                <Label>Main features</Label>
                <Bullets items={project.highlights} />
              </section>
              {project.challenges && project.challenges.length > 0 && (
                <section>
                  <Label>Technical challenges</Label>
                  <Bullets items={project.challenges} />
                </section>
              )}
              {project.learned && project.learned.length > 0 && (
                <section>
                  <Label>What I learned</Label>
                  <Bullets items={project.learned} />
                </section>
              )}
            </div>

            <aside className="space-y-6 md:col-span-2 md:border-l md:border-line md:pl-8">
              <div>
                <Label>Role</Label>
                <p className="mt-2">{project.role}</p>
              </div>
              <div>
                <Label>Stack</Label>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <li key={s} className="rounded-md border border-line bg-ink/50 px-2.5 py-1 font-mono text-[11px] text-fg/80">
                      {s}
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

            {project.architecture && project.architecture.length > 0 && (
              <section className="md:col-span-5">
                <Label>Architecture &amp; workflow</Label>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {project.architecture.map((d) => (
                    <figure key={d.src} className="overflow-hidden rounded-lg border border-line bg-ink/50">
                      <div className="relative aspect-[16/10]">
                        <Image src={d.src} alt={d.alt} fill sizes="(min-width: 1040px) 480px, 100vw" className="object-contain" />
                      </div>
                      {d.caption && <figcaption className="border-t border-line px-4 py-2 text-sm text-muted">{d.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>
        </motion.article>
      )}
    </dialog>
  );
}
