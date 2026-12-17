import { Quote, Star } from "lucide-react";
import { qualities, testimonials } from "@/data/testimonials";

export function TestimonialGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t, index) => (
        <figure key={t.quote} className="panel-surface relative flex flex-col overflow-hidden rounded-3xl border border-border p-7">
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-workflow-violet to-transparent" aria-hidden />
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="flex text-workflow-turquoise" aria-hidden>{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</span>
              <span className="font-medium">{t.rating}</span>
            </div>
            <Quote className="size-7 text-workflow-violet/60" aria-hidden />
          </div>
          <blockquote className="mt-6 flex-1 leading-relaxed text-foreground">"{t.quote}"</blockquote>
          {t.date && <figcaption className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">{t.date}</figcaption>}
          <span className="sr-only">Testimonial {index + 1}</span>
        </figure>
      ))}
    </div>
  );
}

export function QualityBadges() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Endorsed qualities">
      {qualities.map((q) => <li key={q} className="rounded-full border border-workflow-blue/30 bg-workflow-blue/5 px-4 py-2 text-sm text-foreground shadow-card">{q}</li>)}
    </ul>
  );
}
