export const site = {
  name: "Adedoyin Juwon",
  role: "AI & CRM Workflow Automation Specialist",
  description:
    "Adedoyin Juwon is an AI Automation Specialist focused on CRM implementation, monday.com and Airtable systems, n8n automation and business process automation.",
  linkedin: "https://www.linkedin.com/in/adedoyin-timilehin-juwon-56777541a",
  upwork: "https://www.upwork.com/freelancers/~014dd7a458ee1a0188",
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;

export function pageHead(title: string, description: string) {
  const full = `${title} | Adedoyin Juwon`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
    ],
  };
}
