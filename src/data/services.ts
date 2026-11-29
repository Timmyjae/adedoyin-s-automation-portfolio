export type Service = {
  id: string; letter: string; title: string; value: string; items: string[];
  tools?: string[]; note?: string; developing?: boolean; projectLink?: string; body?: string;
};

export const services: Service[] = [
  { id: "crm", letter: "A", title: "CRM Implementation & Business Systems", value: "A single, organised place for leads, clients and operations, so nothing slips through the cracks.",
    items: ["CRM setup", "Database architecture", "Lead and contact management", "Pipelines", "Custom fields", "Connected boards and databases", "Dashboards", "Data migration", "Documentation and handover"],
    tools: ["Airtable", "monday.com", "HubSpot", "GoHighLevel", "Notion"], note: "Salesforce and SmartSuite: hands-on knowledge, not client implementations." },
  { id: "automation", letter: "B", title: "AI & Workflow Automation", value: "Repetitive steps handled automatically, so your team spends time on work that needs a person.",
    items: ["Process automation", "Lead routing", "Email classification", "Integrations", "Notifications", "Human-in-the-loop flows", "Error handling"],
    tools: ["n8n", "Make.com", "Zapier", "monday.com Automations", "OpenAI", "ChatGPT", "Claude"] },
  { id: "support", letter: "C", title: "AI-Powered Customer Support", value: "Faster, consistent replies to customer emails, with a person stepping in when the AI shouldn't answer alone.",
    items: ["Gmail ingestion", "Classification", "RAG retrieval", "AI replies", "Human escalation"], projectLink: "ai-customer-support-n8n" },
  { id: "voice", letter: "D", title: "AI Voice Assistants", value: "Exploring how voice AI can answer and route routine calls.", developing: true,
    items: [], tools: ["Vapi", "ElevenLabs"], body: "A developing capability. I'm exploring voice assistant builds with these tools; no production deployments or client results are claimed." },
  { id: "content", letter: "E", title: "AI Content Creation", value: "Eye-catching promotional and short-form content produced efficiently with AI tools.",
    items: ["AI video", "Promo concepts", "Short-form videos", "Scripts", "Scene development", "Visuals"] },
  { id: "social", letter: "F", title: "Social Media & Content Operations", value: "Consistent, organised content publishing from idea to post.",
    items: ["TikTok football content", "Movie and entertainment content", "Planning", "Research", "Publishing workflows"] },
  { id: "youtube", letter: "G", title: "YouTube Automation", value: "More organised YouTube content workflows from research to publishing.", developing: true, items: [],
    body: "I'm developing practical experience with AI-assisted YouTube content workflows, exploring how research, scripting, content production and publishing processes can become more organised and efficient." },
];

export type GalleryItem = { title: string; label: "Sample" | "Demonstration" | "Personal content"; image?: string; projectSlug?: string };

export const aiContentGallery: GalleryItem[] = [
  { title: "AI Promotional Advertisement, School Sample", label: "Sample", projectSlug: "ai-promo-school-sample" },
  { title: "AI Content Demo for an Automation Agency", label: "Demonstration", projectSlug: "ai-content-demo-agency" },
];

export const socialGallery: GalleryItem[] = [
  { title: "Football content", label: "Personal content", projectSlug: "football-entertainment-content" },
  { title: "Movie clips", label: "Personal content", projectSlug: "football-entertainment-content" },
  { title: "Football content", label: "Personal content", projectSlug: "football-entertainment-content" },
];
