import { useState } from "react";
import { toolGroups } from "@/data/tools";
import { cn } from "@/lib/utils";
import { ToolChip } from "./ProjectBits";

export function ToolsExplorer() {
  const [active, setActive] = useState(0);
  const group = toolGroups[active] ?? toolGroups[0]!;
  return (
    <div>
      <div role="tablist" aria-label="Tool categories" className="flex gap-2 overflow-x-auto pb-2">
        {toolGroups.map((g, i) => (
          <button key={g.category} role="tab" type="button" aria-selected={i === active} aria-controls="tools-panel" onClick={() => setActive(i)}
            className={cn("shrink-0 rounded-full border px-4 py-2 text-sm transition", i === active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
            {g.category}
          </button>
        ))}
      </div>
      <div id="tools-panel" role="tabpanel" className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Hands-on</h3>
          {group.handsOn.length ? (
            <div className="mt-4 flex flex-wrap gap-2">{group.handsOn.map((t) => <ToolChip key={t} name={t} />)}</div>
          ) : <p className="mt-4 text-sm text-muted-foreground">None in this category yet.</p>}
          {group.note && <p className="mt-4 text-xs text-muted-foreground">{group.note}</p>}
        </div>
        <div className="rounded-2xl border border-dashed border-border p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Exploring</h3>
          {group.exploring.length ? (
            <div className="mt-4 flex flex-wrap gap-2">{group.exploring.map((t) => <ToolChip key={t} name={t} exploring />)}</div>
          ) : <p className="mt-4 text-sm text-muted-foreground">None in this category.</p>}
          {group.exploring.length > 0 && <p className="mt-4 text-xs text-muted-foreground">Developing capability; no production deployments or client results claimed.</p>}
        </div>
      </div>
    </div>
  );
}
