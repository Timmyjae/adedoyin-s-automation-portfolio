import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Briefcase } from "lucide-react";
import { pageHead } from "@/data/site";
import { ContactCTA, PageHero, Section, SocialLinks } from "@/components/site/Layout";
import { MediaPlaceholder } from "@/components/site/Media";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", "About Adedoyin Juwon, an AI & CRM Workflow Automation Specialist with around three years across CRM systems, workflow automation and digital operations."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About" title="Hi, I'm Adedoyin." />
      <Section className="pt-8 md:pt-10">
        <div className="grid gap-12 md:grid-cols-[2fr_3fr]">
          <MediaPlaceholder label="Portrait coming soon" className="aspect-[4/5]" />
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>I'm Adedoyin, an AI & CRM Workflow Automation Specialist focused on helping businesses organise their operations and make better use of technology.</p>
            <p>I design connected systems, structure information and automate repetitive work across CRM platforms, project management tools, AI applications and digital content.</p>
            <p>I've built systems for recruitment, agency operations, events, customer support, sales and business administration.</p>
            <p className="text-foreground">I believe technology should make operations easier to manage, not more complicated.</p>
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5 text-base">
                <GraduationCap className="size-5 text-primary" aria-hidden />
                <h2 className="mt-3 font-semibold text-foreground">Education</h2>
                <p className="mt-1 text-sm">Bachelor's Degree in Library and Information Science</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 text-base">
                <Briefcase className="size-5 text-primary" aria-hidden />
                <h2 className="mt-3 font-semibold text-foreground">Experience</h2>
                <p className="mt-1 text-sm">Approximately three years across virtual assistance, customer support, CRM systems, workflow automation and digital operations.</p>
              </div>
            </div>
            <SocialLinks />
          </div>
        </div>
      </Section>
      <ContactCTA />
    </>
  );
}
