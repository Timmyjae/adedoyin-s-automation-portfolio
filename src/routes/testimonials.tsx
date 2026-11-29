import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/data/site";
import { ContactCTA, PageHero, Section, SectionHeading } from "@/components/site/Layout";
import { QualityBadges, TestimonialGrid } from "@/components/site/Testimonials";

export const Route = createFileRoute("/testimonials")({
  head: () => pageHead("Testimonials", "Client feedback for Adedoyin Juwon, AI & CRM Workflow Automation Specialist."),
  component: Testimonials,
});

function Testimonials() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title="Feedback from clients" />
      <Section className="pt-8 md:pt-10"><TestimonialGrid /></Section>
      <Section className="pt-0 md:pt-0">
        <SectionHeading eyebrow="Endorsed qualities" title="What clients highlighted" />
        <div className="mt-8"><QualityBadges /></div>
      </Section>
      <ContactCTA />
    </>
  );
}
