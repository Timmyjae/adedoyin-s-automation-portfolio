import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { filterProjects, projectCategories, projects } from "@/data/projects";
import { pageHead } from "@/data/site";
import { ContactCTA, PageHero, Section } from "@/components/site/Layout";
import { ProjectCard } from "@/components/site/ProjectBits";
import { cn } from "@/lib/utils";


function readSearch(s: Record<string, unknown>): { category?: string; q?: string } {
  const out: { category?: string; q?: string } = {};
  if (typeof s["category"] === "string" && s["category"]) out.category = s["category"] as string;
  if (typeof s["q"] === "string" && s["q"]) out.q = s["q"] as string;
  return out;
}

export const Route = createFileRoute("/projects/")({
  validateSearch: readSearch,
  head: () => pageHead("Projects", "CRM, monday.com, Airtable, Notion, n8n automation, GoHighLevel and AI content projects by Adedoyin Juwon."),
  component: Projects,
});

function Projects() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = projectCategories.find((c) => c === category);
  const list = filterProjects(projects, active, q);
  return (
    <>
      <PageHero eyebrow="Projects" title="Systems, automations and content I've built" intro="Each project is labelled honestly as client work, a demonstration, a personal project, a learning project, practical builds or an AI sample." variant="crm" />
      <Section>
        <div className="panel-surface flex flex-col gap-5 rounded-3xl border border-border p-5">
          <label className="relative block max-w-md">
            <span className="sr-only">Search projects</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input type="search" value={q ?? ""} placeholder="Search by title, tool or feature"
              onChange={(e) => navigate({ to: ".", search: (prev) => { const n = { ...prev }; delete n.q; return e.target.value ? { ...n, q: e.target.value } : n; }, replace: true })}
              className="w-full rounded-full border border-input bg-background/60 py-3 pl-11 pr-4 text-sm placeholder:text-muted-foreground focus:border-workflow-blue focus:outline-hidden" />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter by category">
            {[undefined, ...projectCategories].map((c) => (
              <Link key={c ?? "all"} to="." search={(prev) => { const n = { ...prev }; delete n.category; return c ? { ...n, category: c } : n; }} aria-pressed={active === c}
                className={cn("shrink-0 rounded-full border px-4 py-2 text-sm transition", active === c ? "border-workflow-blue/50 bg-workflow-blue/15 text-foreground" : "border-border bg-background/30 text-muted-foreground hover:text-foreground")}>
                {c ?? "All"}
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">{list.length} project{list.length === 1 ? "" : "s"}</p>
        {list.length ? (
          <div className="project-gallery mt-6 grid gap-6 md:grid-cols-2">{list.map((p, i) => <ProjectCard key={p.slug} project={p} featured={i === 0 && !p.placeholder} />)}</div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-border bg-card/20 p-10 text-center text-muted-foreground">
            No projects match. <Link to="." search={{}} className="text-primary">Clear filters</Link>
          </div>
        )}
      </Section>
      <ContactCTA />
    </>
  );
}
