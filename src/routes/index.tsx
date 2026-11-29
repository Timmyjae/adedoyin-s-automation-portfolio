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

export const Route = createFileRoute("/")({
  head: () => pageHead("AI Automation Specialist & CRM Implementation", "Adedoyin Juwon is an AI Automation Specialist helping businesses with CRM implementation, monday.com and Airtable systems, n8n automation and business process automation."),
  component: Home,
});

const icons = [Boxes, Bot, Blocks, Clapperboard, FolderKanban];

function Home() {
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <div className="bg-glow">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:pb-24 md:pt-32">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Adedoyin Juwon · AI & CRM Workflow Automation Specialist</p>
          <h1 className="mt-5 max-w-4xl animate-fade-up text-4xl font-semibold leading-[1.1] md:text-6xl">
            Building Smarter Business Systems with <span className="text-gradient">AI, Automation and Connected Workflows.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            I help businesses bring structure to their operations through CRM systems, intelligent automation, AI-powered workflows and practical digital solutions.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
              Explore My Work <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link to="/contact" className="inline-flex rounded-full border border-border px-6 py-3 text-sm font-medium transition hover:border-primary/60">
              Let's Discuss a Project
            </Link>
          </div>
        </div>
      </div>

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((c, i) => {
            const Icon = icons[i] ?? Boxes;
            return (
              <div key={c.title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <Icon className="size-5 text-primary" aria-hidden />
                <h3 className="mt-4 text-base font-semibold leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Featured work" title="Selected projects" />
          <Link to="/projects" className="text-sm font-medium text-primary">View all projects →</Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr]">
          <MediaPlaceholder label="Portrait coming soon" className="aspect-[4/5]" />
          <div>
            <SectionHeading eyebrow="About" title="Technology should make operations easier to manage." />
            <p className="mt-5 text-muted-foreground">
              I'm Adedoyin, an AI & CRM Workflow Automation Specialist focused on helping businesses organise their operations and make better use of technology. I design connected systems, structure information and automate repetitive work.
            </p>
            <Link to="/about" className="mt-6 inline-flex text-sm font-medium text-primary">More about me →</Link>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Process" title="How I Turn Business Problems Into Working Systems" />
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {processSteps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="font-display text-sm text-primary">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Testimonials" title="What clients say" />
          <Link to="/testimonials" className="text-sm font-medium text-primary">All testimonials →</Link>
        </div>
        <div className="mt-10"><TestimonialGrid /></div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Services" title="How I can help" />
          <Link to="/services" className="text-sm font-medium text-primary">All services →</Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s) => (
            <Link key={s.id} to="/services" hash={s.id} className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.value}</p>
            </Link>
          ))}
        </div>
      </Section>

      <ContactCTA />
    </>
  );
}
