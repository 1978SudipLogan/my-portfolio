import Image from "next/image";
import type { Project } from "@/data/types";
import { ProjectArt } from "./ProjectArt";

/** Project screenshot when one exists, otherwise the generated artwork. */
export function ProjectCover({ project, className = "", sizes }: { project: Project; className?: string; sizes: string }) {
  if (!project.image) return <ProjectArt project={project} className={className} />;
  return (
    <Image
      src={project.image}
      alt={`${project.title} — ${project.tagline}`}
      fill
      sizes={sizes}
      className={`object-cover object-top ${className}`}
    />
  );
}
