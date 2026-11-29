export type ToolGroup = { category: string; handsOn: string[]; exploring: string[]; note?: string };

export const toolGroups: ToolGroup[] = [
  { category: "CRM & Business Systems", handsOn: ["Airtable", "monday.com", "HubSpot", "GoHighLevel", "Notion", "Salesforce", "SmartSuite"], exploring: [], note: "Salesforce and SmartSuite: hands-on knowledge, not client implementations." },
  { category: "Automation", handsOn: ["n8n", "Make.com", "Zapier"], exploring: [] },
  { category: "AI", handsOn: ["OpenAI", "ChatGPT", "Claude", "Claude Code", "Lovable", "RAG", "Prompt engineering"], exploring: [] },
  { category: "Voice AI", handsOn: [], exploring: ["Vapi", "ElevenLabs"] },
  { category: "Productivity", handsOn: ["Google Workspace", "Excel", "Slack", "Typeform", "Tally", "Fillout"], exploring: [] },
  { category: "Content", handsOn: ["AI video and image tools", "Video editing tools"], exploring: [] },
];

export const businessValue = [
  "Less repetitive admin", "Better operational visibility", "Organised customer data", "Faster enquiry handling",
  "Better task coordination", "Less manual entry", "Consistent processes", "Connected apps", "Structured support",
];
