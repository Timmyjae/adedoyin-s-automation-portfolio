import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Briefcase } from "lucide-react";
import { pageHead } from "@/data/site";
import { ContactCTA, PageHero, Section, SectionHeading, SocialLinks } from "@/components/site/Layout";
import { MediaPlaceholder } from "@/components/site/Media";
import { ProcessMap } from "@/components/site/WorkflowVisual";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", "About Adedoyin Juwon, an AI & CRM Workflow Automation Specialist with around three years across CRM systems, workflow automation and digital operations."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About" title="Hi, I'm Adedoyin." variant="crm" />
      <Section>
        <div className="grid gap-12 md:grid-cols-[2fr_3fr]">
          <MediaPlaceholder label="Portrait coming soon" className="aspect-[4/5] self-start" />
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>I'm Adedoyin, an AI & CRM Workflow Automation Specialist focused on helping businesses organise their operations and make better use of technology.</p>
            <p>I design connected systems, structure information and automate repetitive work across CRM platforms, project management tools, AI applications and digital content.</p>
            <p>I've built systems for recruitment, agency operations, events, customer support, sales and business administration.</p>
            <p className="border-l-2 border-workflow-turquoise pl-5 text-foreground">I believe technology should make operations easier to manage, not more complicated.</p>
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div className="panel-surface rounded-3xl border border-border p-6 text-base">
                <GraduationCap className="size-5 text-workflow-blue" aria-hidden />
                <h2 className="mt-4 font-semibold text-foreground">Education</h2>
                <p className="mt-2 text-sm leading-relaxed">Bachelor's Degree in Library and Information Science</p>
              </div>
              <div className="panel-surface rounded-3xl border border-border p-6 text-base">
                <Briefcase className="size-5 text-workflow-violet" aria-hidden />
                <h2 className="mt-4 font-semibold text-foreground">Experience</h2>
                <p className="mt-2 text-sm leading-relaxed">Approximately three years across virtual assistance, customer support, CRM systems, workflow automation and digital operations.</p>
              </div>
            </div>
            <SocialLinks />
          </div>
        </div>
      </Section>
      <Section className="pt-0 md:pt-0">
        <SectionHeading eyebrow="Approach" title="From business process to connected system" intro="A visual view of how I move from understanding a process to improving the system around it." />
        <div className="mt-10"><ProcessMap /></div>
      </Section>
      <ContactCTA />
    </>
  );
}
