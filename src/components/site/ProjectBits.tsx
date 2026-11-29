import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Project, ProjectType } from "@/data/projects";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "./Media";

const typeStyles: Record<ProjectType, string> = {
  "Client work": "bg-primary text-primary-foreground",
  Demonstration: "border border-primary/50 text-primary",
  "Personal project": "border border-border text-foreground",
  "Learning project": "border border-dashed border-muted-foreground/60 text-muted-foreground",
  "Practical builds": "bg-secondary text-secondary-foreground",
  "AI sample": "border border-success/60 text-success",
  Placeholder: "border border-dashed border-border text-muted-foreground",
};

export function TypeLabel({ type, className }: { type: ProjectType; className?: string }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium", typeStyles[type], className)}>{type}</span>;
}

export function ToolChip({ name, exploring }: { name: string; exploring?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs", exploring ? "border border-dashed border-muted-foreground/50 text-muted-foreground" : "bg-secondary text-secondary-foreground")}>
      {name}{exploring && <span className="text-[10px] uppercase tracking-wide">· exploring</span>}
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const thumb = project.media.thumbnail;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-0.5 hover:border-primary/40 shadow-card">
      <div className="p-3 pb-0">
        {thumb ? <img src={thumb.src} alt={thumb.alt} loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-xl object-cover" />
          : <MediaPlaceholder label={project.placeholder ? "Screenshots and walkthroughs coming soon" : "Screenshots coming soon"} />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <TypeLabel type={project.type} className="self-start" />
        <h3 className="mt-3 text-lg font-semibold leading-snug">{project.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{project.tools.map((t) => <ToolChip key={t} name={t} />)}</div>
        {project.features.length > 0 && (
          <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
            {project.features.slice(0, 3).map((f) => <li key={f} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden />{f}</li>)}
          </ul>
        )}
        <Link to="/projects/$slug" params={{ slug: project.slug }} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary">
          Explore project <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
          <span className="sr-only">: {project.title}</span>
        </Link>
      </div>
    </article>
  );
}
