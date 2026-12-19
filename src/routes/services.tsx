import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { aiContentGallery, services, socialGallery, type GalleryItem, type Service } from "@/data/services";
import { businessValue } from "@/data/tools";
import { pageHead } from "@/data/site";
import { ContactCTA, PageHero, Section, SectionHeading } from "@/components/site/Layout";
import { ToolChip } from "@/components/site/ProjectBits";
import { MediaPlaceholder } from "@/components/site/Media";
import { ToolsExplorer } from "@/components/site/ToolsExplorer";
import { ServiceWorkflow, type WorkflowVariant } from "@/components/site/WorkflowVisual";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Services", "CRM Implementation, AI & workflow automation with n8n, AI-powered customer support, AI content creation and content operations by Adedoyin Juwon."),
  component: Services,
});

function Gallery({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g, i) => {
        const inner = (
          <>
            {g.image ? <img src={g.image} alt={g.title} loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-2xl object-cover" />
              : <MediaPlaceholder label="Media coming soon" video />}
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-1">
              <span className="min-w-0 truncate text-sm font-medium">{g.title}</span>
              <span className="shrink-0 rounded-full border border-border bg-background/40 px-2 py-0.5 text-xs text-muted-foreground">{g.label}</span>
            </div>
          </>
        );
        return g.projectSlug ? (
          <Link key={`${g.title}-${i}`} to="/projects/$slug" params={{ slug: g.projectSlug }} className="panel-surface block min-w-0 rounded-3xl border border-border p-3 pb-4 transition duration-300 hover:-translate-y-1 hover:border-workflow-violet/40">{inner}</Link>
        ) : <div key={`${g.title}-${i}`} className="panel-surface min-w-0 rounded-3xl border border-border p-3 pb-4">{inner}</div>;
      })}
    </div>
  );
}

function serviceVariant(id: string): WorkflowVariant {
  if (id === "crm") return "crm";
  if (id === "automation") return "automation";
  if (id === "support") return "support";
  if (id === "voice") return "voice";
  return "dashboard";
}

function ServiceBlock({ s }: { s: Service }) {
  return (
    <article id={s.id} className="service-feature scroll-mt-24 border-b border-border py-8 md:py-10">
      <div className="service-split grid items-center gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg border border-workflow-violet/30 bg-workflow-violet/10 font-display text-xs text-workflow-violet">{s.letter}</span>
            <h3 className="text-xl font-semibold">{s.title}</h3>
            {s.developing && <span className="rounded-full border border-dashed border-muted-foreground/60 px-2.5 py-0.5 text-xs text-muted-foreground">Exploring · developing capability</span>}
          </div>
          <p className="mt-4 leading-relaxed text-muted-foreground">{s.value}</p>
          {s.body && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>}
          {s.items.length > 0 && !s.projectLink && (
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {s.items.map((it) => <li key={it} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-workflow-turquoise" aria-hidden />{it}</li>)}
            </ul>
          )}
          {s.projectLink && (
            <p className="mt-5 text-sm leading-relaxed">
              Gmail ingestion, classification, RAG retrieval, AI replies and human escalation, shown in practice in{" "}
              <Link to="/projects/$slug" params={{ slug: s.projectLink }} className="font-medium text-primary underline-offset-4 hover:underline">the n8n AI customer support project</Link>.
            </p>
          )}
          {s.tools && <div className="mt-5 flex flex-wrap gap-2">{s.tools.map((t) => <ToolChip key={t} name={t} exploring={s.developing ?? false} />)}</div>}
          {s.note && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{s.note}</p>}
        </div>
        <ServiceWorkflow variant={serviceVariant(s.id)} className="service-visual self-center p-4 shadow-glow" />
      </div>
    </article>
  );
}

function Services() {
  const content = services.find((s) => s.id === "content")!;
  const social = services.find((s) => s.id === "social")!;
  const rest = services.filter((s) => s.id !== "content" && s.id !== "social");
  return (
    <>
      <PageHero eyebrow="Services" title="Systems, automation and content that make work easier." variant="automation" />
      <Section>
        <div className="grid gap-5">{rest.slice(0, 4).map((s) => <ServiceBlock key={s.id} s={s} />)}</div>
      </Section>

      <div id="content" className="scroll-mt-16 border-y border-border bg-card/15">
        <Section>
          <SectionHeading eyebrow="E · AI Content Creation" title="AI Content Creation" intro={content.value} />
          <div className="mt-6 flex flex-wrap gap-2">{content.items.map((i) => <ToolChip key={i} name={i} />)}</div>
          <p className="mt-4 text-sm text-muted-foreground">Each example is labelled as a sample, demonstration or personal content.</p>
          <div className="mt-10"><Gallery items={aiContentGallery} /></div>
        </Section>
      </div>

      <Section id="social" className="scroll-mt-16">
        <SectionHeading eyebrow="F · Social Media" title={social.title} intro={social.value} />
        <div className="mt-6 flex flex-wrap gap-2">{social.items.map((i) => <ToolChip key={i} name={i} />)}</div>
        <div className="mt-10"><Gallery items={socialGallery} /></div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-5">{rest.slice(4).map((s) => <ServiceBlock key={s.id} s={s} />)}</div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Tools" title="Tools I work with" intro="Hands-on tools I've built with, kept separate from tools I'm still exploring." />
        <div className="mt-10"><ToolsExplorer /></div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Business value" title="What better systems change" />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {businessValue.map((b) => <li key={b} className="panel-surface flex items-center gap-3 rounded-2xl border border-border px-5 py-4"><Check className="size-4 shrink-0 text-workflow-turquoise" aria-hidden />{b}</li>)}
        </ul>
      </Section>
      <ContactCTA />
    </>
  );
}
