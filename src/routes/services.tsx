import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { aiContentGallery, services, socialGallery, type GalleryItem, type Service } from "@/data/services";
import { businessValue } from "@/data/tools";
import { pageHead } from "@/data/site";
import { ContactCTA, PageHero, Section, SectionHeading } from "@/components/site/Layout";
import { ToolChip } from "@/components/site/ProjectBits";
import { MediaPlaceholder } from "@/components/site/Media";
import { ToolsExplorer } from "@/components/site/ToolsExplorer";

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
            {g.image ? <img src={g.image} alt={g.title} loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-xl object-cover" />
              : <MediaPlaceholder label="Media coming soon" video />}
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="min-w-0 truncate text-sm font-medium">{g.title}</span>
              <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">{g.label}</span>
            </div>
          </>
        );
        return g.projectSlug ? (
          <Link key={`${g.title}-${i}`} to="/projects/$slug" params={{ slug: g.projectSlug }} className="block rounded-2xl border border-border bg-card p-3 transition hover:border-primary/40">{inner}</Link>
        ) : <div key={`${g.title}-${i}`} className="rounded-2xl border border-border bg-card p-3">{inner}</div>;
      })}
    </div>
  );
}

function ServiceBlock({ s }: { s: Service }) {
  return (
    <article id={s.id} className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-display text-sm text-primary">{s.letter}</span>
        <h3 className="text-xl font-semibold">{s.title}</h3>
        {s.developing && <span className="rounded-full border border-dashed border-muted-foreground/60 px-2.5 py-0.5 text-xs text-muted-foreground">Exploring · developing capability</span>}
      </div>
      <p className="mt-3 text-muted-foreground">{s.value}</p>
      {s.body && <p className="mt-3 text-sm text-muted-foreground">{s.body}</p>}
      {s.items.length > 0 && !s.projectLink && (
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {s.items.map((it) => <li key={it} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{it}</li>)}
        </ul>
      )}
      {s.projectLink && (
        <p className="mt-5 text-sm">
          Gmail ingestion, classification, RAG retrieval, AI replies and human escalation, shown in practice in{" "}
          <Link to="/projects/$slug" params={{ slug: s.projectLink }} className="font-medium text-primary underline-offset-4 hover:underline">the n8n AI customer support project</Link>.
        </p>
      )}
      {s.tools && <div className="mt-5 flex flex-wrap gap-2">{s.tools.map((t) => <ToolChip key={t} name={t} exploring={s.developing ?? false} />)}</div>}
      {s.note && <p className="mt-3 text-xs text-muted-foreground">{s.note}</p>}
    </article>
  );
}

function Services() {
  const content = services.find((s) => s.id === "content")!;
  const social = services.find((s) => s.id === "social")!;
  const rest = services.filter((s) => s.id !== "content" && s.id !== "social");
  return (
    <>
      <PageHero eyebrow="Services" title="Systems, automation and content that make work easier." />
      <Section className="pt-8 md:pt-10">
        <div className="grid gap-5">{rest.slice(0, 4).map((s) => <ServiceBlock key={s.id} s={s} />)}</div>
      </Section>

      <div id="content" className="scroll-mt-16 border-y border-border bg-card/40">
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
          {businessValue.map((b) => <li key={b} className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4"><Check className="size-4 shrink-0 text-primary" aria-hidden />{b}</li>)}
        </ul>
      </Section>
      <ContactCTA />
    </>
  );
}
