import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Bot, Blocks, Clapperboard, FolderKanban } from "lucide-react";
import { capabilities, processSteps } from "@/data/home";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { pageHead } from "@/data/site";
import { ContactCTA, Section, SectionHeading } from "@/components/site/Layout";
import { ProjectCard } from "@/components/site/ProjectBits";
import { TestimonialGrid } from "@/components/site/Testimonials";
import { MediaPlaceholder } from "@/components/site/Media";
import { HeroWorkflow } from "@/components/site/WorkflowVisual";

export const Route = createFileRoute("/")({
  head: () => pageHead("AI Automation Specialist & CRM Implementation", "Adedoyin Juwon is an AI Automation Specialist helping businesses with CRM implementation, monday.com and Airtable systems, n8n automation and business process automation."),
  component: Home,
});

const icons = [Boxes, Bot, Blocks, Clapperboard, FolderKanban];

function Home() {
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <div className="relative overflow-hidden border-b border-border/70 bg-glow">
        <div className="pointer-events-none absolute inset-0 workflow-grid opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-16 md:pb-20 md:pt-20 lg:grid-cols-[1.04fr_0.96fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-workflow-blue/25 bg-workflow-blue/5 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-workflow-blue">
              <span className="size-1.5 rounded-full bg-workflow-turquoise" aria-hidden /> Business Systems & Automation Specialist
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Adedoyin Juwon · AI & CRM Workflow Automation Specialist</p>
            <h1 className="mt-5 max-w-4xl animate-fade-up text-4xl font-semibold leading-[1.08] md:text-6xl">
              Building Smarter Business Systems with <span className="text-gradient">AI, Automation and Connected Workflows.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              I help businesses bring structure to their operations through CRM systems, intelligent automation, AI-powered workflows and practical digital solutions.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:opacity-90">
                Explore My Work <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className="inline-flex rounded-full border border-border bg-card/40 px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-workflow-violet/60 hover:bg-secondary">
                Let's Discuss a Project
              </Link>
            </div>
          </div>
          <HeroWorkflow />
        </div>
      </div>

      <Section>
        <div className="capability-composition grid gap-x-8 sm:grid-cols-2 lg:grid-cols-6">
          {capabilities.map((c, i) => {
            const Icon = icons[i] ?? Boxes;
            return (
              <div key={c.title} className={`group border-t border-border py-6 transition duration-300 hover:border-workflow-blue/50 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background/50"><Icon className="size-4 text-workflow-turquoise" aria-hidden /></span>
                  <span className="font-display text-[10px] text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="pt-4 md:pt-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Featured work" title="Selected projects" />
          <Link to="/projects" className="text-sm font-medium text-primary transition hover:text-workflow-turquoise">View all projects →</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => <ProjectCard key={p.slug} project={p} featured={i === 0} />)}
        </div>
      </Section>

      <div className="editorial-band border-y border-border">
      <Section>
        <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr]">
          <MediaPlaceholder label="Portrait coming soon" className="aspect-[4/5]" />
          <div>
            <SectionHeading eyebrow="About" title="Technology should make operations easier to manage." />
            <p className="mt-5 leading-relaxed text-muted-foreground">
              I'm Adedoyin, an AI & CRM Workflow Automation Specialist focused on helping businesses organise their operations and make better use of technology. I design connected systems, structure information and automate repetitive work.
            </p>
            <Link to="/about" className="mt-6 inline-flex text-sm font-medium text-primary transition hover:text-workflow-turquoise">More about me →</Link>
          </div>
        </div>
      </Section>
      </div>

      <Section>
        <SectionHeading eyebrow="Process" title="How I Turn Business Problems Into Working Systems" />
        <ol className="process-timeline relative mt-10 grid gap-5 md:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-linear-to-r from-workflow-blue via-workflow-violet to-workflow-turquoise opacity-30 md:block" aria-hidden />
          {processSteps.map((s, i) => (
            <li key={s.title} className="relative border-l border-border pb-4 pl-6 pt-2">
              <span className="flex size-8 items-center justify-center rounded-full border border-workflow-violet/30 bg-background font-display text-xs text-workflow-violet">0{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Testimonials" title="What clients say" />
          <Link to="/testimonials" className="text-sm font-medium text-primary transition hover:text-workflow-turquoise">All testimonials →</Link>
        </div>
        <div className="mt-10"><TestimonialGrid /></div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Services" title="How I can help" />
          <Link to="/services" className="text-sm font-medium text-primary transition hover:text-workflow-turquoise">All services →</Link>
        </div>
        <div className="mt-8 border-t border-border">
          {services.slice(0, 4).map((s) => (
            <Link key={s.id} to="/services" hash={s.id} className="group grid gap-3 border-b border-border py-6 transition duration-300 hover:border-workflow-burgundy/60 sm:grid-cols-[40px_1fr_1.3fr] sm:items-center">
              <span className="font-display text-xs text-workflow-violet">{s.letter}</span>
              <h3 className="font-semibold transition group-hover:text-workflow-blue">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.value}</p>
            </Link>
          ))}
        </div>
      </Section>

      <ContactCTA />
    </>
  );
}
