import { useState } from "react";
import { toolGroups } from "@/data/tools";
import { cn } from "@/lib/utils";
import { ToolChip } from "./ProjectBits";

export function ToolsExplorer() {
  const [active, setActive] = useState(0);
  const group = toolGroups[active] ?? toolGroups[0]!;
  return (
    <div className="panel-surface rounded-3xl border border-border p-4 md:p-6">
      <div role="tablist" aria-label="Tool categories" className="flex gap-2 overflow-x-auto pb-3">
        {toolGroups.map((g, i) => (
          <button key={g.category} role="tab" type="button" aria-selected={i === active} aria-controls="tools-panel" onClick={() => setActive(i)}
            className={cn("shrink-0 rounded-full border px-4 py-2 text-sm transition", i === active ? "border-workflow-blue/50 bg-workflow-blue/15 text-foreground" : "border-border bg-background/30 text-muted-foreground hover:text-foreground")}>
            {g.category}
          </button>
        ))}
      </div>
      <div id="tools-panel" role="tabpanel" className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background/40 p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground"><span className="size-1.5 rounded-full bg-workflow-turquoise" aria-hidden />Hands-on</h3>
          {group.handsOn.length ? (
            <div className="mt-4 flex flex-wrap gap-2">{group.handsOn.map((t) => <ToolChip key={t} name={t} />)}</div>
          ) : <p className="mt-4 text-sm text-muted-foreground">None in this category yet.</p>}
          {group.note && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{group.note}</p>}
        </div>
        <div className="rounded-2xl border border-dashed border-border bg-background/20 p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground"><span className="size-1.5 rounded-full bg-workflow-violet" aria-hidden />Exploring</h3>
          {group.exploring.length ? (
            <div className="mt-4 flex flex-wrap gap-2">{group.exploring.map((t) => <ToolChip key={t} name={t} exploring />)}</div>
          ) : <p className="mt-4 text-sm text-muted-foreground">None in this category.</p>}
          {group.exploring.length > 0 && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Developing capability; no production deployments or client results claimed.</p>}
        </div>
      </div>
    </div>
  );
}
