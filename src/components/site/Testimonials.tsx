import { Star } from "lucide-react";
import { qualities, testimonials } from "@/data/testimonials";

export function TestimonialGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t) => (
        <figure key={t.quote} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-2 text-sm">
            <span className="flex text-primary" aria-hidden>{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</span>
            <span className="font-medium">{t.rating}</span>
          </div>
          <blockquote className="mt-4 flex-1 text-foreground">"{t.quote}"</blockquote>
          {t.date && <figcaption className="mt-4 text-sm text-muted-foreground">{t.date}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function QualityBadges() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Endorsed qualities">
      {qualities.map((q) => <li key={q} className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-foreground">{q}</li>)}
    </ul>
  );
}
