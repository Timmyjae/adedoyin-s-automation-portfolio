import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { contactProjectTypes } from "@/data/projects";
import { pageHead } from "@/data/site";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { PageHero, Section, SocialLinks } from "@/components/site/Layout";
import { ContactWorkflow } from "@/components/site/WorkflowVisual";

function readSearch(s: Record<string, unknown>): { type?: string } {
  const out: { type?: string } = {};
  if (typeof s["type"] === "string" && s["type"]) out.type = s["type"] as string;
  return out;
}

export const Route = createFileRoute("/contact")({
  validateSearch: readSearch,
  head: () => pageHead("Contact", "Discuss a CRM, workflow automation or AI project with Adedoyin Juwon."),
  component: Contact,
});

const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"];
const fieldCls = "w-full rounded-xl border border-input bg-background/65 px-4 py-3 text-sm transition placeholder:text-muted-foreground focus:border-workflow-blue focus:outline-hidden focus:ring-2 focus:ring-workflow-blue/10 aria-[invalid=true]:border-destructive";

function Contact() {
  const { type } = Route.useSearch();
  const initialType = contactProjectTypes.find((t) => t === type) ?? "";
  const [startedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const raw = Object.fromEntries(["name", "email", "company", "projectType", "budget", "message", "website"].map((k) => [k, String(f.get(k) ?? "")]));
    const parsed = contactSchema.safeParse({ ...raw, startedAt });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) { const k = String(i.path[0]); if (!errs[k]) errs[k] = i.message; }
      setErrors(errs);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data }, { onSuccess: (r) => { if (r.ok) setSent(true); } });
  }

  const serverError = mutation.data && !mutation.data.ok ? mutation.data.error : mutation.isError ? "Your message couldn't be sent. Please check your connection and try again." : null;

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's Build Something That Makes Work Easier." variant="automation"
        intro="Whether you need a better CRM, connected workflows, AI-powered automation or help organising your business operations, I'd be happy to discuss what you're trying to achieve." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
          {sent ? (
            <div role="status" className="panel-surface rounded-3xl border border-success/40 p-10 text-center">
              <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden />
              <h2 className="mt-4 text-2xl font-semibold">Thanks, your message has been sent.</h2>
              <p className="mt-2 text-muted-foreground">I'll review it and get back to you.</p>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="panel-surface grid gap-5 rounded-3xl border border-border p-6 md:grid-cols-2 md:p-8">
              <Field id="name" label="Name" error={errors["name"]}><input id="name" name="name" autoComplete="name" maxLength={100} aria-invalid={!!errors["name"]} className={fieldCls} /></Field>
              <Field id="email" label="Email" error={errors["email"]}><input id="email" name="email" type="email" autoComplete="email" maxLength={255} aria-invalid={!!errors["email"]} className={fieldCls} /></Field>
              <Field id="company" label="Company" error={errors["company"]}><input id="company" name="company" autoComplete="organization" maxLength={150} aria-invalid={!!errors["company"]} className={fieldCls} /></Field>
              <Field id="projectType" label="Project type" error={errors["projectType"]}>
                <select id="projectType" name="projectType" defaultValue={initialType} aria-invalid={!!errors["projectType"]} className={fieldCls}>
                  <option value="" disabled>Choose one</option>
                  {contactProjectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field id="budget" label="Budget range (optional)" className="md:col-span-2">
                <select id="budget" name="budget" defaultValue="" className={fieldCls}>
                  <option value="">Prefer not to say</option>
                  {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </Field>
              <Field id="message" label="Message" error={errors["message"]} className="md:col-span-2">
                <textarea id="message" name="message" rows={6} maxLength={3000} aria-invalid={!!errors["message"]} className={fieldCls} placeholder="What are you trying to achieve?" />
              </Field>
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              {serverError && <p role="alert" className="text-sm text-destructive md:col-span-2">{serverError}</p>}
              <button type="submit" disabled={mutation.isPending} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:opacity-90 disabled:opacity-60 md:col-span-2 md:justify-self-start">
                {mutation.isPending && <Loader2 className="size-4 animate-spin" aria-hidden />} Send message
              </button>
            </form>
          )}
          <aside className="space-y-4">
            <ContactWorkflow />
            <h2 className="text-lg font-semibold">Elsewhere</h2>
            <p className="text-sm text-muted-foreground">The form is the best way to reach me. You can also view my profiles:</p>
            <SocialLinks />
          </aside>
        </div>
      </Section>
    </>
  );
}

function Field({ id, label, error, children, className }: { id: string; label: string; error?: string | undefined; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
    </div>
  );
}
