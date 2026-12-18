import { useState } from "react";
import { ImageIcon, Play, X } from "lucide-react";
import type { ProjectMedia } from "@/data/projects";
import { cn } from "@/lib/utils";

export function MediaPlaceholder({ label = "Screenshots coming soon", video, className }: { label?: string; video?: boolean; className?: string }) {
  return (
    <div className={cn("media-blueprint relative flex aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-border bg-card/25 text-muted-foreground", className)}>
      <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
      <div className="absolute inset-5 border border-border/70" aria-hidden><span className="absolute -left-px -top-px size-5 border-l-2 border-t-2 border-workflow-blue/60" /><span className="absolute -bottom-px -right-px size-5 border-b-2 border-r-2 border-workflow-burgundy/80" /></div>
      <span className="relative flex size-12 items-center justify-center rounded-2xl border border-border bg-card/70 shadow-card">
        {video ? <Play className="size-5 text-workflow-violet" aria-hidden /> : <ImageIcon className="size-5 text-workflow-blue" aria-hidden />}
      </span>
      <span className="relative px-4 text-center text-sm">{label}</span>
    </div>
  );
}

function vimeoId(url: string) {
  const m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return m?.[1];
}

export function VimeoEmbed({ url, title }: { url: string; title: string }) {
  const [play, setPlay] = useState(false);
  const id = vimeoId(url);
  if (!id) return <MediaPlaceholder video label="Walkthrough video coming soon" />;
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-border bg-secondary shadow-card">
      {play ? (
        <iframe src={`https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`} title={title} className="size-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="workflow-grid flex size-full flex-col items-center justify-center gap-3 text-foreground" aria-label={`Play video: ${title}`}>
          <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow"><Play className="size-6" aria-hidden /></span>
          <span className="text-sm text-muted-foreground">Play walkthrough</span>
        </button>
      )}
    </div>
  );
}

export function ScreenshotGallery({ shots }: { shots: ProjectMedia["screenshots"] }) {
  const [active, setActive] = useState<number | null>(null);
  if (shots.length === 0) return <MediaPlaceholder />;
  const current = active !== null ? shots[active] : undefined;
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {shots.map((s, i) => (
          <button key={s.src} type="button" onClick={() => setActive(i)} className="overflow-hidden rounded-2xl border border-border shadow-card transition hover:border-workflow-blue/50" aria-label={`Enlarge: ${s.alt}`}>
            <img src={s.src} alt={s.alt} loading="lazy" width={1280} height={720} className="aspect-video w-full object-cover" />
          </button>
        ))}
      </div>
      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[60] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md" onClick={() => setActive(null)}>
          <button type="button" className="absolute right-4 top-4 rounded-full border border-border bg-secondary p-2" aria-label="Close" onClick={() => setActive(null)} autoFocus><X className="size-5" /></button>
          <img src={current.src} alt={current.alt} className="max-h-full max-w-full rounded-2xl border border-border" />
        </div>
      )}
    </>
  );
}
