import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Project, ProjectType } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectWorkflow } from "./WorkflowVisual";

const typeStyles: Record<ProjectType, string> = {
  "Client work": "border border-workflow-turquoise/40 bg-workflow-turquoise/10 text-workflow-turquoise",
  Demonstration: "border border-workflow-violet/45 bg-workflow-violet/10 text-workflow-violet",
  "Personal project": "border border-border bg-secondary/60 text-foreground",
  "Learning project": "border border-dashed border-muted-foreground/60 text-muted-foreground",
  "Practical builds": "border border-workflow-blue/40 bg-workflow-blue/10 text-workflow-blue",
  "AI sample": "border border-workflow-burgundy/60 bg-workflow-burgundy/15 text-foreground",
  Placeholder: "border border-dashed border-border text-muted-foreground",
};

export function TypeLabel({ type, className }: { type: ProjectType; className?: string }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium", typeStyles[type], className)}>{type}</span>;
}

export function ToolChip({ name, exploring }: { name: string; exploring?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs", exploring ? "border-dashed border-muted-foreground/50 text-muted-foreground" : "border-border bg-background/45 text-secondary-foreground")}>
      {name}{exploring && <span className="text-[10px] uppercase tracking-wide">· exploring</span>}
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const thumb = project.media.thumbnail;
  const mediaLabel = project.placeholder ? "Screenshots and walkthroughs coming soon" : "Screenshots coming soon";
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border panel-surface transition duration-300 hover:-translate-y-1 hover:border-workflow-blue/40 hover:shadow-glow">
      <div className="p-3 pb-0">
        {thumb ? <img src={thumb.src} alt={thumb.alt} loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-2xl object-cover" />
          : <ProjectWorkflow project={project} mediaLabel={mediaLabel} />}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <TypeLabel type={project.type} className="self-start" />
        <h3 className="mt-4 text-lg font-semibold leading-snug">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{project.tools.map((t) => <ToolChip key={t} name={t} />)}</div>
        {project.features.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            {project.features.slice(0, 3).map((f) => <li key={f} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full bg-workflow-turquoise" aria-hidden />{f}</li>)}
          </ul>
        )}
        <Link to="/projects/$slug" params={{ slug: project.slug }} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary">
          Explore project <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
          <span className="sr-only">: {project.title}</span>
        </Link>
      </div>
    </article>
  );
}
