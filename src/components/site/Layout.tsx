import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Linkedin, Briefcase, ArrowUpRight } from "lucide-react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { ServiceWorkflow, type WorkflowVariant } from "./WorkflowVisual";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Adedoyin <span className="text-gradient">Juwon</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-border bg-card/35 p-1 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground shadow-card" }} activeOptions={{ exact: n.to === "/" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:opacity-90 md:inline-flex">
          Let's Discuss a Project <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>
        <button type="button" className="rounded-full border border-border bg-card/50 p-2.5 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background/95 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b border-border py-3 text-base text-muted-foreground"
              activeProps={{ className: "text-foreground" }} activeOptions={{ exact: n.to === "/" }}>
              {n.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
            Let's Discuss a Project <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2 text-sm text-foreground transition hover:-translate-y-0.5 hover:border-workflow-blue/60 hover:bg-secondary">
        <Linkedin className="size-4 text-workflow-blue" aria-hidden /> LinkedIn
      </a>
      <a href={site.upwork} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2 text-sm text-foreground transition hover:-translate-y-0.5 hover:border-workflow-turquoise/60 hover:bg-secondary">
        <Briefcase className="size-4 text-workflow-turquoise" aria-hidden /> Upwork
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-border bg-card/15">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-display text-lg font-semibold">Adedoyin Juwon</p>
          <p className="mt-1 text-sm text-muted-foreground">{site.role}</p>
          <SocialLinks className="mt-5" />
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-muted-foreground transition hover:text-foreground">{n.label}</Link>
          ))}
        </nav>
      </div>
      <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Adedoyin Juwon</p>
    </footer>
  );
}

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={cn("mx-auto max-w-6xl px-5 py-12 md:py-16", className)}>{children}</section>;
}

export function SectionHeading({ eyebrow, title, intro, className }: { eyebrow?: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary"><span className="h-px w-6 bg-linear-to-r from-workflow-blue to-workflow-violet" aria-hidden />{eyebrow}</p>}
      <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, variant = "dashboard" }: { eyebrow: string; title: string; intro?: string; variant?: WorkflowVariant }) {
  return (
    <div className="relative overflow-hidden border-b border-border/70 bg-glow">
      <div className="pointer-events-none absolute inset-0 workflow-grid opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-16 md:grid-cols-[1.3fr_0.7fr] md:pb-16 md:pt-24">
        <div>
          <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary"><span className="size-1.5 rounded-full bg-workflow-turquoise shadow-glow" aria-hidden />{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl animate-fade-up text-4xl font-semibold leading-[1.12] md:text-5xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        </div>
        <ServiceWorkflow variant={variant} className="hidden p-4 shadow-card md:block" />
      </div>
    </div>
  );
}

export function ContactCTA() {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-[2rem] border border-border panel-surface p-8 md:p-12">
        <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-workflow-turquoise">Start a conversation</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-4xl">Let's Build Something That Makes Work Easier.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Tell me what you're trying to achieve and I'll get back to you.</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:opacity-90">
              Let's Discuss a Project <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ServiceWorkflow variant="automation" className="hidden bg-background/60 p-4 lg:block" />
        </div>
      </div>
    </Section>
  );
}
