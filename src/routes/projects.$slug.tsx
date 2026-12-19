import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { Section } from "@/components/site/Layout";
import { ProjectCard, ToolChip, TypeLabel } from "@/components/site/ProjectBits";
import { MediaPlaceholder, ScreenshotGallery, VimeoEmbed } from "@/components/site/Media";
import { ProjectWorkflow } from "@/components/site/WorkflowVisual";
import { BrokerageCaseStudy } from "@/components/site/BrokerageCaseStudy";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project not found | Adedoyin Juwon" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.project;
    const t = `${p.title} | Adedoyin Juwon`;
    return { meta: [
      { title: t }, { name: "description", content: p.summary },
      { property: "og:title", content: t }, { property: "og:description", content: p.summary },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  notFoundComponent: () => (
    <Section><h1 className="text-3xl font-semibold">Project not found</h1>
      <Link to="/projects" className="mt-6 inline-flex text-primary">Back to projects</Link></Section>
  ),
  errorComponent: () => (
    <Section><h1 className="text-3xl font-semibold">This project didn't load</h1>
      <Link to="/projects" className="mt-6 inline-flex text-primary">Back to projects</Link></Section>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const related = projects.filter((o) => o.slug !== p.slug && o.categories.some((c) => p.categories.includes(c))).slice(0, 3);
  return (
    <>
      <div className="relative overflow-hidden border-b border-border/70 bg-glow">
        <div className="pointer-events-none absolute inset-0 workflow-grid opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-12 md:pb-16 md:pt-16">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"><ArrowLeft className="size-4" aria-hidden /> All projects</Link>
          <div className={p.caseStudy ? "mt-8" : "mt-8 grid items-center gap-10 lg:grid-cols-[1fr_380px]"}>
            <div>
              <div className="flex flex-wrap gap-2"><TypeLabel type={p.type} />{p.categories.map((c) => <span key={c} className="rounded-full border border-border bg-card/30 px-2.5 py-1 text-xs text-muted-foreground">{c}</span>)}</div>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">{p.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{p.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">{p.tools.map((t) => <ToolChip key={t} name={t} />)}</div>
            </div>
            {!p.caseStudy && <ProjectWorkflow project={p} className="shadow-glow" />}
          </div>
        </div>
      </div>

      {p.caseStudy ? <BrokerageCaseStudy project={p} /> : <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-12">
            <div className="space-y-4">
              {p.media.vimeoUrl ? <VimeoEmbed url={p.media.vimeoUrl} title={`${p.title} walkthrough`} />
                : p.media.expectsVideo ? <MediaPlaceholder video label="Walkthrough video coming soon" /> : null}
              <ScreenshotGallery shots={p.media.screenshots} />
            </div>
            <div><h2 className="text-2xl font-semibold">Purpose</h2><p className="mt-3 leading-relaxed text-muted-foreground">{p.purpose}</p></div>
            <div><h2 className="text-2xl font-semibold">What I built</h2><p className="mt-3 leading-relaxed text-muted-foreground">{p.built}</p></div>
            {p.features.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold">Key features</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {p.features.map((f) => <li key={f} className="panel-surface flex gap-3 rounded-2xl border border-border p-4 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-workflow-turquoise" aria-hidden />{f}</li>)}
                </ul>
              </div>
            )}
            {p.notes && p.notes.length > 0 && (
              <div className="rounded-3xl border border-workflow-violet/20 bg-workflow-violet/5 p-6">
                <h2 className="flex items-center gap-2 text-lg font-semibold"><Info className="size-4 text-workflow-violet" aria-hidden /> Notes</h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
            )}
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="panel-surface rounded-3xl border border-workflow-blue/25 p-6 shadow-glow">
              <h2 className="text-lg font-semibold">Need something similar?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Tell me about your process and I'll suggest how a system like this could work for you.</p>
              <Link to="/contact" search={{ type: p.contactProjectType }} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-90">
                Discuss a similar project <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </Section>}

      {related.length > 0 && (
        <Section className="pt-0 md:pt-0">
          <h2 className="text-2xl font-semibold">Related projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProjectCard key={r.slug} project={r} />)}</div>
        </Section>
      )}
    </>
  );
}
