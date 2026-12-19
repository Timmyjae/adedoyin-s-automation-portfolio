import commandCenter from "@/assets/brokerage/command-center.png.asset.json";
import masterListings from "@/assets/brokerage/master-listings.png.asset.json";
import agents from "@/assets/brokerage/agents.png.asset.json";
import timeline from "@/assets/brokerage/timeline.png.asset.json";

export const projectCategories = [
  "CRM & Business Systems", "monday.com", "Airtable", "Notion", "n8n & AI Automation",
  "GoHighLevel", "AI Content Creation", "Websites & Digital Experiences", "Social Media Content",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectType = "Client work" | "Demonstration" | "Personal project" | "Learning project" | "Practical builds" | "AI sample" | "Placeholder";

export type ProjectMedia = {
  thumbnail?: { src: string; alt: string; preserveAppearance?: boolean };
  screenshots: { src: string; alt: string; caption?: string; width?: number; height?: number }[];
  vimeoUrl?: string;
  /** Show a "walkthrough coming soon" slot when no video is supplied yet. */
  expectsVideo?: boolean;
};

export type Project = {
  slug: string; title: string; type: ProjectType; categories: ProjectCategory[]; tools: string[];
  summary: string; purpose: string; built: string; features: string[]; notes?: string[];
  caseStudy?: { challenge: string; solution: string; architecture: { title: string; description: string }[]; automation: string; evidence: string };
  featured?: boolean; placeholder?: boolean; contactProjectType: string; media: ProjectMedia;
};

const noMedia: ProjectMedia = { screenshots: [] };

export const projects: Project[] = [
  {
    slug: "brokerage-listing-operations-hub", title: "Brokerage Listing Operations Hub", type: "Demonstration",
    categories: ["CRM & Business Systems", "monday.com"], tools: ["monday.com"],
    summary: "A monday.com workspace bringing three connected operational boards together with a live Brokerage Listing Command Center dashboard.",
    purpose: "Organize brokerage operations through three separate but connected boards presented together in one workspace, alongside a live Command Center dashboard.",
    built: "Designed a monday.com workspace with three dedicated operational boards and a live dashboard that brings key brokerage information together. Organized listing records, agent data, transaction milestones, and management views to make day-to-day operations easier to monitor.",
    features: ["Centralized listing management", "Clearer agent oversight", "Transaction milestone tracking", "Workload visibility", "Consolidated management reporting"],
    notes: ["The workspace uses demonstration data. Dashboard sample figures are not verified business results.", "Specific automation recipes, triggers, actions, notifications, and outcomes have not yet been verified."],
    contactProjectType: "CRM Implementation & Business Systems",
    caseStudy: {
      challenge: "Brokerage teams need a structured way to manage property listings, agent information, transaction milestones, and performance without having operational information scattered across separate tracking systems.",
      solution: "Designed a monday.com workspace with three dedicated operational boards and a live dashboard that brings key brokerage information together. Organized listing records, agent data, transaction milestones, and management views to make day-to-day operations easier to monitor.",
      architecture: [
        { title: "Master Listings", description: "Centralizes property listing records, including property details, listing IDs, listing status, priority, property type, assigned agents, offer status, next actions, and closing information. Views include Active Listings, Under Contract, Upcoming Closings, High Priority, Listings With Offers, Closing Calendar, and Agent Workload View." },
        { title: "Brokerage Agents", description: "Organizes agent records, market regions, performance status, pipeline and closed values, current workload, listing counts, and commission information." },
        { title: "Listing Timeline", description: "Tracks transaction milestones, assigned agents, milestone status, start and end dates, timeline stages, and closing progress." },
        { title: "Command Center dashboard", description: "The live Brokerage Listing Command Center connects all three boards and provides a consolidated operational overview. Widgets include total pipeline value, active listings, listing portfolio overview, listings under contract, offer status distribution, priority distribution, listings by status, agent performance, and a closing calendar." },
      ],
      automation: "Some automations are configured in the workspace, providing automation support for brokerage operations. Exact recipes have not yet been verified; no specific triggers, actions, notifications, or outcomes are claimed.",
      evidence: "The system demonstrates centralized listing management, clearer agent oversight, transaction milestone tracking, workload visibility, and consolidated management reporting. The workspace uses demonstration data: dashboard figures are samples, not verified business results. No quantified time savings, productivity improvements, financial outcomes, or client testimonials are claimed.",
    },
    media: {
      thumbnail: { src: commandCenter.url, alt: "Brokerage Listing Command Center dashboard", preserveAppearance: true },
      screenshots: [
        { src: commandCenter.url, alt: "Command Center Dashboard", caption: "Management dashboard showing pipeline value, active listings, listing distribution, offer status, and performance reporting. Figures shown are demonstration data.", width: 1919, height: 876 },
        { src: masterListings.url, alt: "Master Listings Board", caption: "Property listing records with statuses, priorities, assigned agents, and property details.", width: 1919, height: 880 },
        { src: agents.url, alt: "Brokerage Agents Board", caption: "Agent records showing workload, performance status, listings, and commission-related information.", width: 1919, height: 836 },
        { src: timeline.url, alt: "Listing Timeline Board", caption: "Property milestones and transaction stages with assigned agents and closing timelines.", width: 1919, height: 865 },
      ],
    },
  },

  {
    slug: "monday-crm-workflow-system", title: "monday.com CRM Workflow System", type: "Client work",
    categories: ["CRM & Business Systems", "monday.com"], tools: ["monday.com", "monday.com Automations"], featured: true,
    summary: "Redesigned and optimised a client's monday.com CRM workspace with connected boards, automations and KPI dashboards.",
    purpose: "Bring structure to a client's monday.com CRM workspace so deal, market and status information stays connected and up to date.",
    built: "Redesigned and optimised a client's monday.com workspace with custom fields, board relationships, automations, mirrored data and KPI dashboards. Connected Deals with Markets, synchronised Market Overview data, tracked status (Pass, Missing, Expired) and triggered notifications from business rules.",
    features: ["Custom fields", "Board relationships connecting Deals with Markets", "Mirrored data synchronising Market Overview", "Status tracking: Pass, Missing, Expired", "Notifications triggered from business rules", "Automations", "KPI dashboards"],
    notes: ["Resolved workflow conflicts with monday.com Support."],
    contactProjectType: "CRM Implementation & Business Systems", media: noMedia,
  },
  {
    slug: "airtable-operations-systems", title: "Airtable Operations Systems", type: "Placeholder",
    categories: ["CRM & Business Systems", "Airtable"], tools: ["Airtable"], placeholder: true,
    summary: "Screenshots and walkthroughs coming soon.", purpose: "Details coming soon.", built: "Details coming soon.", features: [],
    contactProjectType: "CRM Implementation & Business Systems", media: { screenshots: [], expectsVideo: true },
  },
  {
    slug: "notion-recruitment-operations-hub", title: "Notion Recruitment Operations Hub", type: "Demonstration",
    categories: ["CRM & Business Systems", "Notion"], tools: ["Notion"],
    summary: "A connected Notion workspace for running recruitment from job opening to offer.",
    purpose: "Keep recruitment information connected in one workspace.",
    built: "Connected workspace for candidates, job openings, interviews, recruiters, tasks and offers.",
    features: ["Candidates", "Job openings", "Interviews", "Recruiters", "Tasks", "Offers"],
    contactProjectType: "CRM Implementation & Business Systems", media: noMedia,
  },
  {
    slug: "notion-event-operations-hub", title: "Notion Event Operations Hub", type: "Demonstration",
    categories: ["CRM & Business Systems", "Notion"], tools: ["Notion"],
    summary: "A Notion hub for coordinating event vendors, speakers, sponsorships, tasks and budget.",
    purpose: "Coordinate the moving parts of an event in one place.",
    built: "Vendors, speaker schedules, sponsorships, tasks and budget monitoring.",
    features: ["Vendors", "Speaker schedules", "Sponsorships", "Tasks", "Budget monitoring"],
    contactProjectType: "CRM Implementation & Business Systems", media: noMedia,
  },
  {
    slug: "notion-agency-growth-operations-hub", title: "Notion Agency Growth Operations Hub", type: "Demonstration",
    categories: ["CRM & Business Systems", "Notion"], tools: ["Notion"], featured: true,
    summary: "An agency operations workspace with a dashboard for risks, overdue work, approvals, workload and deadlines.",
    purpose: "Give an agency a clear view of clients, delivery and team capacity.",
    built: "Clients, projects, deliverables, tasks, requests, approvals, deadlines and team capacity, with a dashboard for risks, overdue work, pending approvals, workload and upcoming deadlines.",
    features: ["Clients", "Projects", "Deliverables", "Tasks", "Requests", "Approvals", "Deadlines", "Team capacity", "Dashboard: risks, overdue work, pending approvals, workload, upcoming deadlines"],
    contactProjectType: "CRM Implementation & Business Systems", media: noMedia,
  },
  {
    slug: "ai-customer-support-n8n", title: "AI Customer Support Automation with n8n | Gmail, RAG & Human Escalation", type: "Demonstration",
    categories: ["n8n & AI Automation"], tools: ["n8n", "Gmail", "OpenAI", "Vector store (RAG)"], featured: true,
    summary: "An AI customer support workflow for a sample online electronics store, with knowledge retrieval and human escalation.",
    purpose: "Demonstration for a sample online electronics store: answer customer emails accurately and hand over to a person when needed.",
    built: "Gmail ingestion, AI email classification, vector-store knowledge retrieval, OpenAI-generated replies, out-of-scope handling, human escalation, human review when the AI lacks information, and Gmail thread replies.",
    features: ["Gmail ingestion", "AI email classification", "Vector-store knowledge retrieval", "OpenAI-generated replies", "Out-of-scope handling", "Human escalation", "Human review when the AI lacks information", "Gmail thread replies"],
    notes: ["Tested across four scenarios."],
    contactProjectType: "AI-Powered Customer Support", media: { screenshots: [], expectsVideo: true },
  },
  {
    slug: "n8n-ai-email-lead-management", title: "n8n AI Email & Lead Management", type: "Demonstration",
    categories: ["n8n & AI Automation"], tools: ["n8n", "Google Sheets", "AI"],
    summary: "Classifies incoming studio emails, organises client and applicant details and drafts replies.",
    purpose: "Keep a studio's inbox organised and make sure every enquiry is handled.",
    built: "Classifies incoming studio emails, extracts client/applicant details, organises them in Google Sheets, drafts replies for existing clients, flags incomplete enquiries and routes unmatched emails to manual review.",
    features: ["Email classification", "Client/applicant detail extraction", "Google Sheets organisation", "Draft replies for existing clients", "Incomplete enquiry flags", "Manual review routing for unmatched emails"],
    contactProjectType: "AI & Workflow Automation", media: noMedia,
  },
  {
    slug: "home-care-scheduling-workflow", title: "Home Care Scheduling Workflow", type: "Demonstration",
    categories: ["CRM & Business Systems", "monday.com"], tools: ["monday.com", "monday.com Automations"],
    summary: "A monday.com scheduling workflow for home care visits, confirmations, rescheduling and escalation.",
    purpose: "Demonstrate how home care visit scheduling can be structured and automated in monday.com.",
    built: "Visit types, scheduling intervals, due dates, windows, geographic zones, caregiver confirmation, rescheduling, escalation and notification logic.",
    features: ["Visit types", "Scheduling intervals", "Due dates and windows", "Geographic zones", "Caregiver confirmation", "Rescheduling", "Escalation", "Notification logic"],
    notes: ["Some automation testing was limited by the plan.", "No dashboard was built."],
    contactProjectType: "CRM Implementation & Business Systems", media: noMedia,
  },
  {
    slug: "airtable-diamond-inventory-sales", title: "Airtable Diamond Inventory & Sales", type: "Demonstration",
    categories: ["CRM & Business Systems", "Airtable"], tools: ["Airtable"],
    summary: "Five connected Airtable tables for inventory, suppliers, customers, sales and payments.",
    purpose: "Demonstrate a connected inventory and sales base. This is a demonstration, not a production implementation.",
    built: "Five connected tables covering inventory, suppliers, customers, sales, payments, balances and stock movements, with calculated fields and views for inventory age and gross margin.",
    features: ["Inventory", "Suppliers", "Customers", "Sales", "Payments and balances", "Stock movements", "Calculated fields", "Views for inventory age and gross margin"],
    notes: ["Planned automations (sales updates, reservations, overdue payments, missing info, aging inventory) were not fully tested due to plan limits.", "A demonstration, not a production implementation."],
    contactProjectType: "CRM Implementation & Business Systems", media: noMedia,
  },
  {
    slug: "gohighlevel-builds", title: "GoHighLevel Builds", type: "Practical builds",
    categories: ["GoHighLevel", "CRM & Business Systems", "Websites & Digital Experiences"], tools: ["GoHighLevel"],
    summary: "Practical GoHighLevel builds covering websites, calendars, pipelines, forms, workflows and emails.",
    purpose: "Hands-on practice across the core parts of GoHighLevel.",
    built: "Websites, calendars, pipelines and stages, contact imports, smart lists, tags, forms and surveys, workflow automations, manual and HTML email builds.",
    features: ["Websites", "Calendars", "Pipelines and stages", "Contact imports", "Smart lists and tags", "Forms and surveys", "Workflow automations", "Manual and HTML email builds"],
    notes: ["Practical builds; not presented as publicly launched sites or work for paying clients."],
    contactProjectType: "CRM Implementation & Business Systems", media: noMedia,
  },
  {
    slug: "ai-promo-school-sample", title: "AI Promotional Advertisement, School Sample", type: "AI sample",
    categories: ["AI Content Creation"], tools: ["AI video and image tools"],
    summary: "An AI-produced promotional advertisement created as a sample for a school.",
    purpose: "A sample showing AI-assisted promotional video production.",
    built: "An AI promotional advertisement sample.", features: [],
    notes: ["A sample; not commissioned or published by any school."],
    contactProjectType: "AI Content Creation", media: { screenshots: [], expectsVideo: true },
  },
  {
    slug: "ai-content-demo-agency", title: "AI Content Demo for an Automation Agency", type: "Demonstration",
    categories: ["AI Content Creation"], tools: ["AI video and image tools"],
    summary: "An AI content demonstration created for an automation agency concept.",
    purpose: "A demonstration of AI content creation.",
    built: "An AI content demonstration.", features: [],
    notes: ["A demonstration; not commissioned by any brand."],
    contactProjectType: "AI Content Creation", media: { screenshots: [], expectsVideo: true },
  },
  {
    slug: "football-entertainment-content", title: "Football & Entertainment Content", type: "Personal project",
    categories: ["Social Media Content"], tools: ["TikTok", "Video editing tools"],
    summary: "Selected examples from my own TikTok pages: football content and movie clips.",
    purpose: "Personal content pages for football and entertainment.",
    built: "Selected examples from my own TikTok pages: football content and movie clips.", features: ["Football content", "Movie clips"],
    contactProjectType: "Social Media & Content Operations", media: noMedia,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function filterProjects(list: Project[], category: string | undefined, q: string | undefined) {
  const term = (q ?? "").trim().toLowerCase();
  return list.filter((p) => {
    if (category && !p.categories.includes(category as ProjectCategory)) return false;
    if (!term) return true;
    const hay = [p.title, p.summary, p.built, ...p.tools, ...p.features].join(" ").toLowerCase();
    return hay.includes(term);
  });
}

export const contactProjectTypes = [
  "CRM Implementation & Business Systems", "AI & Workflow Automation", "AI-Powered Customer Support",
  "AI Voice Assistants", "AI Content Creation", "Social Media & Content Operations", "YouTube Automation", "Other",
];
