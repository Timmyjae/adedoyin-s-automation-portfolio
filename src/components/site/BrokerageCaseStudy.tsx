import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Expand } from "lucide-react";
import type { Project } from "@/data/projects";
import { Section } from "./Layout";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function BrokerageCaseStudy({ project }: { project: Project }) {
  const details = project.caseStudy;
  if (!details) return null;
  return (
    <Section>
      <div className="space-y-12 md:space-y-16">
        <section aria-label="Project screenshots" className="space-y-8">
          {project.media.screenshots.map((shot, i) => (
            <figure key={shot.src} className="overflow-hidden rounded-2xl border border-border panel-surface shadow-card">
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
                <h2 className="text-lg font-semibold">{shot.alt}</h2>
                <span className="shrink-0 text-xs text-muted-foreground">{i === 0 ? "Featured screenshot" : `Board ${i} of 3`}</span>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <button type="button" aria-label={`Enlarge: ${shot.alt}`} className="group relative block w-full bg-background focus-visible:outline-2 focus-visible:outline-primary">
                    <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} className="h-auto w-full" />
                    <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-2 text-xs text-foreground"><Expand className="size-4" aria-hidden />Enlarge screenshot</span>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-h-[94dvh] w-[96vw] max-w-[1600px] overflow-auto rounded-2xl border-border p-4 pt-10">
                  <DialogTitle>{shot.alt}</DialogTitle>
                  <DialogDescription>{shot.caption} Scroll horizontally on smaller screens to read the original screenshot.</DialogDescription>
                  <div className="overflow-auto">
                    <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className="h-auto w-full min-w-[1200px]" />
                  </div>
                </DialogContent>
              </Dialog>
              <figcaption className="px-5 py-4 text-sm leading-relaxed text-muted-foreground">{shot.caption}</figcaption>
            </figure>
          ))}
        </section>
        <div className="grid gap-10 md:grid-cols-2">
          <section><h2 className="text-2xl font-semibold">Project overview</h2><p className="mt-4 leading-relaxed text-muted-foreground">{project.purpose}</p></section>
          <section><h2 className="text-2xl font-semibold">Client challenge</h2><p className="mt-4 leading-relaxed text-muted-foreground">{details.challenge}</p></section>
        </div>
        <section className="panel-surface rounded-3xl border border-workflow-blue/25 p-6 md:p-8"><h2 className="text-2xl font-semibold">Solution · How I helped</h2><p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">{details.solution}</p></section>
        <section>
          <h2 className="text-2xl font-semibold">System architecture</h2>
          <p className="mt-3 text-muted-foreground">Three connected boards, one consolidated operational dashboard.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {details.architecture.map((board, i) => <article key={board.title} className="panel-surface rounded-2xl border border-border p-6"><span className="text-xs font-medium tracking-widest text-workflow-turquoise">0{i + 1}</span><h3 className="mt-3 text-xl font-semibold">{board.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{board.description}</p></article>)}
          </div>
        </section>
        <section><h2 className="text-2xl font-semibold">Automation support</h2><p className="mt-4 leading-relaxed text-muted-foreground">{details.automation}</p></section>
        <section>
          <h2 className="text-2xl font-semibold">Demonstrated capabilities</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">{project.features.map((feature) => <li key={feature} className="flex items-start gap-3 rounded-2xl border border-border p-4 text-sm"><Check className="size-4 shrink-0 text-workflow-turquoise" aria-hidden />{feature}</li>)}</ul>
          <div className="mt-6 rounded-2xl border border-workflow-violet/25 bg-workflow-violet/5 p-6"><h3 className="text-lg font-semibold">Results and evidence</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{details.evidence}</p></div>
        </section>
        <section className="panel-surface rounded-3xl border border-border p-6 md:p-8"><h2 className="text-2xl font-semibold">Need something similar?</h2><p className="mt-3 text-muted-foreground">Tell me about your process and I'll suggest how a system like this could work for you.</p><Link to="/contact" search={{ type: project.contactProjectType }} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">Discuss a similar project <ArrowRight className="size-4" aria-hidden /></Link></section>
      </div>
    </Section>
  );
}