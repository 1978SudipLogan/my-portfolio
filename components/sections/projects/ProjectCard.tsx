"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import type { PointerEvent } from "react";
import { useFinePointer } from "@/lib/hooks";
import type { Project } from "@/data/types";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { TerminalBar } from "@/components/ui/TerminalBar";
import { Tilt } from "@/components/ui/Tilt";

type Props = { project: Project; index: number; wide: boolean; onOpen: () => void };

export function ProjectCard({ project, index, wide, onOpen }: Props) {
  const fine = useFinePointer();

  // Parallax: pointer offset (-1..1) written as CSS variables, no re-render.
  const onCoverMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    e.currentTarget.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onCoverLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--px", "0");
    e.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className={wide ? "md:col-span-2" : ""}
    >
      <Tilt max={4} className="h-full">
        <article
          data-beam={project.featured ? "always" : undefined}
          className="beam glow-hover group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface/80 has-[:focus-visible]:border-accent/60"
        >
          <TerminalBar path={`~/projects/${project.slug}`} />
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.2, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onPointerMove={onCoverMove}
            onPointerLeave={onCoverLeave}
            className={`relative overflow-hidden ${wide ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"}`}
          >
            <div
              className="absolute -inset-3 transition-transform duration-300 ease-out"
              style={{ transform: "translate3d(calc(var(--px, 0) * -8px), calc(var(--py, 0) * -5px), 0)" }}
            >
              <ProjectCover
                project={project}
                sizes={wide ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 1152px) 542px, (min-width: 768px) 50vw, 100vw"}
                className="absolute inset-0 size-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
            </div>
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
        </article>
      </Tilt>
    </motion.li>
  );
}
