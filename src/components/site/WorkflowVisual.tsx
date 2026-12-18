import { BarChart3, Blocks, GitBranch, Search, Wrench, Zap } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export type WorkflowVariant = "crm" | "automation" | "support" | "voice" | "content" | "dashboard";
type Tone = "blue" | "violet" | "turquoise" | "burgundy";

const toneColor: Record<Tone, string> = {
  blue: "var(--workflow-blue)",
  violet: "var(--workflow-violet)",
  turquoise: "var(--workflow-turquoise)",
  burgundy: "var(--workflow-burgundy)",
};

const variantContent: Record<WorkflowVariant, { nodes: [string, string, string]; captions: [string, string, string]; tone: Tone }> = {
  crm: { nodes: ["Capture", "CRM", "Dashboard"], captions: ["Form submission", "Structured record", "Business data"], tone: "blue" },
  automation: { nodes: ["Trigger", "Decision", "Action"], captions: ["New enquiry", "Rules + conditions", "Notify team"], tone: "violet" },
  support: { nodes: ["Inbox", "Knowledge", "Review"], captions: ["Customer email", "Retrieve + draft", "Human escalation"], tone: "turquoise" },
  voice: { nodes: ["Call", "Assistant", "Route"], captions: ["Routine question", "Voice interaction", "Right next step"], tone: "violet" },
  content: { nodes: ["Brief", "Create", "Publish"], captions: ["Ideas + research", "Assisted production", "Content workflow"], tone: "burgundy" },
  dashboard: { nodes: ["Sources", "Integration", "Insight"], captions: ["Connected apps", "Data in motion", "Clear overview"], tone: "turquoise" },
};

function WorkflowNode({ x, y, width = 140, title, subtitle, tone = "blue" }: {
  x: number;
  y: number;
  width?: number;
  title: string;
  subtitle: string;
  tone?: Tone;
}) {
  return (
    <g>
      <rect x={x + 3} y={y + 6} width={width} height="66" rx="14" fill="var(--background)" opacity="0.75" />
      <rect x={x} y={y} width={width} height="66" rx="14" fill="var(--card)" stroke={toneColor[tone]} strokeOpacity="0.55" />
      <circle cx={x + 17} cy={y + 20} r="4" fill={toneColor[tone]} className="animate-node" />
      <text x={x + 29} y={y + 24} fill="var(--foreground)" fontSize="11" fontWeight="600">{title}</text>
      <text x={x + 15} y={y + 47} fill="var(--muted-foreground)" fontSize="9.5">{subtitle}</text>
    </g>
  );
}

function FlowPath({ d, tone = "blue", muted = false }: { d: string; tone?: Tone; muted?: boolean }) {
  return (
    <>
      <path d={d} fill="none" stroke={toneColor[tone]} strokeOpacity={muted ? 0.16 : 0.3} strokeWidth="5" />
      <path d={d} fill="none" stroke={toneColor[tone]} strokeOpacity={muted ? 0.35 : 0.9} strokeWidth="1.25" className={muted ? undefined : "workflow-flow"} />
    </>
  );
}

export function HeroWorkflow() {
  return (
    <div className="workflow-shell relative overflow-hidden rounded-[2rem] border border-border panel-surface p-4 shadow-glow sm:p-5">
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-border px-2 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-workflow-turquoise opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-workflow-turquoise" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Connected systems in motion</span>
        </div>
        <span className="hidden rounded-full border border-border bg-background/50 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-workflow-turquoise sm:inline-flex">System map</span>
      </div>
      <svg viewBox="0 0 640 430" className="relative z-10 mt-2 w-full" role="img" aria-label="A form submission flows through an automation hub to create a CRM record, send an automated email, notify the team and update a dashboard.">
        <FlowPath d="M164 190 C205 190 205 170 246 170" tone="blue" />
        <FlowPath d="M392 145 C432 120 425 92 466 92" tone="violet" />
        <FlowPath d="M392 170 H466" tone="turquoise" />
        <FlowPath d="M392 195 C432 220 425 248 466 248" tone="blue" />
        <FlowPath d="M316 216 V298 C316 320 300 328 278 328 H240" tone="violet" />
        <FlowPath d="M164 230 C200 280 210 328 240 328" tone="turquoise" muted />

        <WorkflowNode x={24} y={157} title="Form" subtitle="New submission" tone="blue" />
        <WorkflowNode x={246} y={137} width={146} title="Automation hub" subtitle="Rules + integrations" tone="violet" />
        <WorkflowNode x={466} y={59} width={146} title="CRM record" subtitle="Organised data" tone="blue" />
        <WorkflowNode x={466} y={137} width={146} title="Email" subtitle="Automated follow-up" tone="turquoise" />
        <WorkflowNode x={466} y={215} width={146} title="Team" subtitle="Notification sent" tone="blue" />
        <WorkflowNode x={94} y={295} width={146} title="Dashboard" subtitle="Business overview" tone="turquoise" />

        <g transform="translate(420 326)">
          <rect width="192" height="70" rx="14" fill="var(--secondary)" stroke="var(--border)" />
          <text x="16" y="23" fill="var(--muted-foreground)" fontSize="9" letterSpacing="1.2">CONNECTED APPS</text>
          <circle cx="23" cy="47" r="6" fill="var(--workflow-blue)" />
          <circle cx="47" cy="47" r="6" fill="var(--workflow-violet)" />
          <circle cx="71" cy="47" r="6" fill="var(--workflow-turquoise)" />
          <path d="M99 47 H171" stroke="var(--border)" strokeWidth="6" strokeLinecap="round" />
          <path d="M99 47 H145" stroke="var(--workflow-violet)" strokeWidth="2" strokeLinecap="round" className="workflow-flow" />
        </g>
      </svg>
      <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-border px-1 pt-4 text-center">
        {["Capture", "Connect", "Coordinate"].map((label, i) => (
          <div key={label} className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            <span className={cn("size-1 rounded-full", i === 0 ? "bg-workflow-blue" : i === 1 ? "bg-workflow-violet" : "bg-workflow-turquoise")} aria-hidden />
            {label}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-workflow-violet/10 blur-3xl" aria-hidden />
    </div>
  );
}

export function ServiceWorkflow({ variant, className }: { variant: WorkflowVariant; className?: string }) {
  const content = variantContent[variant];
  return (
    <div className={cn("workflow-grid relative overflow-hidden rounded-2xl border border-border bg-background/45 p-3", className)}>
      <div className="relative z-10 flex items-center justify-between px-1 text-[9px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        <span>Workflow map</span>
        <GitBranch className="size-3.5" style={{ color: toneColor[content.tone] }} aria-hidden />
      </div>
      <svg viewBox="0 0 420 184" className="relative z-10 mt-1 w-full" role="img" aria-label={`${content.nodes.join(", ")} workflow illustration`}>
        <FlowPath d="M122 79 H154" tone="blue" />
        <FlowPath d="M266 79 H298" tone={content.tone} />
        {variant === "crm" && <FlowPath d="M352 113 V148 H66 V113" tone="turquoise" muted />}
        {variant === "automation" && (
          <>
            <FlowPath d="M210 113 V148 H353 V113" tone="violet" />
            <path d="M203 142 L210 135 L217 142 L210 149 Z" fill="var(--card)" stroke="var(--workflow-violet)" />
            <text x="224" y="163" fill="var(--muted-foreground)" fontSize="8.5">conditional path</text>
          </>
        )}
        {variant === "support" && <FlowPath d="M210 113 V148 H353 V113" tone="turquoise" muted />}
        {variant === "voice" && <path d="M122 79 H154 M266 79 H298" stroke="var(--workflow-violet)" strokeDasharray="2 5" />}
        {variant === "content" && <FlowPath d="M66 113 V148 H353 V113" tone="burgundy" muted />}
        {variant === "dashboard" && <FlowPath d="M66 113 V148 H353 V113" tone="turquoise" muted />}
        <WorkflowNode x={12} y={46} width={110} title={content.nodes[0]} subtitle={content.captions[0]} tone="blue" />
        <WorkflowNode x={154} y={46} width={112} title={content.nodes[1]} subtitle={content.captions[1]} tone={content.tone} />
        <WorkflowNode x={298} y={46} width={110} title={content.nodes[2]} subtitle={content.captions[2]} tone="turquoise" />
      </svg>
    </div>
  );
}

type ProjectDiagram = { layout: "relations" | "pipeline" | "branch" | "editorial"; nodes: string[]; caption: string; tone: Tone };
const projectDiagrams: Record<string, ProjectDiagram> = {
  "monday-crm-workflow-system": { layout: "relations", nodes: ["Deals", "Markets", "Market Overview", "Status rules", "KPI dashboards"], caption: "Connected boards · mirrored data", tone: "blue" },
  "notion-recruitment-operations-hub": { layout: "pipeline", nodes: ["Candidates", "Job openings", "Interviews", "Offers", "Recruiters + tasks"], caption: "Recruitment · connected stages", tone: "violet" },
  "notion-event-operations-hub": { layout: "relations", nodes: ["Vendors", "Speaker schedules", "Event operations", "Sponsorships", "Budget + tasks"], caption: "Event coordination · one workspace", tone: "turquoise" },
  "notion-agency-growth-operations-hub": { layout: "relations", nodes: ["Clients", "Projects", "Deliverables", "Approvals", "Workload + deadlines"], caption: "Agency delivery · team capacity", tone: "violet" },
  "ai-customer-support-n8n": { layout: "branch", nodes: ["Gmail", "AI classification", "RAG knowledge", "Draft + reply", "Human escalation"], caption: "Knowledge retrieval · human review", tone: "turquoise" },
  "n8n-ai-email-lead-management": { layout: "branch", nodes: ["Studio emails", "Classify + extract", "Google Sheets", "Draft replies", "Manual review"], caption: "Enquiry organisation · review routing", tone: "blue" },
  "home-care-scheduling-workflow": { layout: "branch", nodes: ["Visit types", "Dates + zones", "Confirmation", "Rescheduling", "Escalation"], caption: "Visit scheduling · notification logic", tone: "violet" },
  "airtable-diamond-inventory-sales": { layout: "relations", nodes: ["Suppliers", "Inventory", "Sales", "Customers", "Payments + balances"], caption: "Five related tables · stock movements", tone: "turquoise" },
  "gohighlevel-builds": { layout: "pipeline", nodes: ["Forms + surveys", "Contacts", "Pipelines", "Workflows", "Calendars + emails"], caption: "Practical builds · connected tools", tone: "blue" },
  "ai-promo-school-sample": { layout: "editorial", nodes: ["School sample", "AI production", "Promotional video"], caption: "Promotional advertisement · AI sample", tone: "burgundy" },
  "ai-content-demo-agency": { layout: "editorial", nodes: ["Agency concept", "AI content", "Demonstration"], caption: "Automation agency · content concept", tone: "violet" },
  "football-entertainment-content": { layout: "editorial", nodes: ["Football content", "Movie clips", "Personal TikTok pages"], caption: "Football + entertainment · personal content", tone: "turquoise" },
};

function ProjectSystem({ project }: { project: Project }) {
  const diagram = projectDiagrams[project.slug];
  if (project.placeholder || !diagram) return (
    <div className="media-blueprint flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-6">
      <Blocks className="size-8 text-workflow-blue/50" aria-hidden />
      <span className="text-xs text-muted-foreground">Details coming soon.</span>
    </div>
  );
  const positions = diagram.layout === "relations" ? [[22, 42], [222, 42], [122, 143], [422, 42], [322, 244]]
    : diagram.layout === "branch" ? [[22, 141], [222, 141], [422, 40], [422, 141], [422, 242]]
    : diagram.layout === "pipeline" ? [[22, 50], [222, 50], [422, 50], [422, 216], [122, 216]]
    : [[28, 45], [228, 118], [428, 210]];
  const paths = diagram.layout === "relations" ? ["M172 75 H222", "M297 108 V176 H272", "M422 75 H372 V176 H272", "M197 209 V277 H322"]
    : diagram.layout === "branch" ? ["M172 174 H222", "M372 174 H397 V73 H422", "M372 174 H422", "M397 174 V275 H422"]
    : diagram.layout === "pipeline" ? ["M172 83 H222", "M372 83 H422", "M497 116 V216", "M422 249 H272"]
    : ["M178 78 C208 78 200 151 228 151", "M378 151 C410 151 400 243 428 243"];
  return (
    <div className="project-system workflow-grid relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="absolute inset-0 bg-glow opacity-60" aria-hidden />
      <div className="relative flex items-center justify-between px-5 pt-4 text-[9px] uppercase tracking-[0.16em] text-muted-foreground"><span>{diagram.caption}</span><GitBranch className="size-3 shrink-0 text-workflow-burgundy" aria-hidden /></div>
      <svg viewBox="0 0 620 340" className="relative min-h-0 w-full flex-1" role="img" aria-label={`${project.title}: ${diagram.nodes.join(" → ")}. Workflow illustration, not a screenshot.`}>
        <path d="M14 325 H606" stroke="var(--border)" />
        {paths.map((d, i) => <FlowPath key={d} d={d} tone={i === paths.length - 1 ? "burgundy" : diagram.tone} />)}
        {diagram.nodes.map((title, i) => {
          const position = positions[i];
          if (!position) return null;
          return <WorkflowNode key={title} x={position[0] ?? 0} y={position[1] ?? 0} width={150} title={title} subtitle={project.tools[0] ?? ""} tone={i === diagram.nodes.length - 1 ? "burgundy" : diagram.tone} />;
        })}
        {diagram.layout === "editorial" && <g aria-hidden><rect x="40" y="146" width="136" height="154" rx="12" fill="var(--secondary)" stroke="var(--border)" /><path d="M60 180 H150 M60 200 H120 M60 264 H150" stroke={toneColor[diagram.tone]} strokeOpacity="0.4" /><circle cx="108" cy="235" r="15" fill="var(--card)" stroke={toneColor[diagram.tone]} /></g>}
      </svg>
    </div>
  );
}

export function ProjectWorkflow({ project, mediaLabel, className }: { project: Project; mediaLabel?: string; className?: string }) {
  return (
    <figure className={cn("relative flex aspect-video flex-col overflow-hidden rounded-2xl border border-border bg-background/50", className)}>
      <ProjectSystem project={project} />
      <figcaption className="relative z-10 flex items-center justify-between gap-3 border-t border-border bg-card/70 px-4 py-2.5 text-[10px] text-muted-foreground">
        <span className="uppercase tracking-[0.14em]">Workflow illustration</span>
        {mediaLabel && <span className="text-right">{mediaLabel}</span>}
      </figcaption>
    </figure>
  );
}

const approach = [
  { title: "Discover", icon: Search, tone: "blue" as const },
  { title: "Map", icon: GitBranch, tone: "violet" as const },
  { title: "Build", icon: Blocks, tone: "turquoise" as const },
  { title: "Automate", icon: Zap, tone: "violet" as const },
  { title: "Optimize", icon: BarChart3, tone: "blue" as const },
];

export function ProcessMap() {
  return (
    <ol className="relative grid gap-3 md:grid-cols-5">
      <div className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-linear-to-r from-workflow-blue via-workflow-violet to-workflow-turquoise opacity-40 md:block" aria-hidden />
      {approach.map((step, index) => {
        const Icon = step.icon;
        return (
          <li key={step.title} className="panel-surface relative rounded-2xl border border-border p-5">
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background" style={{ color: toneColor[step.tone] }}>
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="font-display text-xs text-muted-foreground">0{index + 1}</span>
            </div>
            <h3 className="mt-5 font-semibold">{step.title}</h3>
            <div className="mt-4 h-0.5 w-10 rounded-full" style={{ backgroundColor: toneColor[step.tone] }} aria-hidden />
          </li>
        );
      })}
    </ol>
  );
}

export function ContactWorkflow() {
  return (
    <div className="panel-surface rounded-3xl border border-border p-4">
      <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
        <Wrench className="size-3.5 text-workflow-turquoise" aria-hidden /> A clear next step
      </p>
      <ServiceWorkflow variant="automation" />
    </div>
  );
}
