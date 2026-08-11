export type Integration = {
  id: string;
  name: string;
  category:
    | "AI Models"
    | "Case Management"
    | "Comms"
    | "Productivity"
    | "Advertising"
    | "Payments";
  desc: string;
  color: string;
  mono: string;
  defaultConnected?: boolean;
  powers?: string;
};

export const INTEGRATIONS: Integration[] = [
  // AI Models
  {
    id: "openai",
    name: "OpenAI · ChatGPT",
    category: "AI Models",
    desc: "GPT-class reasoning that powers every AI Worker’s understanding and writing.",
    color: "#10a37f",
    mono: "AI",
    defaultConnected: true,
    powers: "Reasoning core",
  },
  {
    id: "anthropic",
    name: "Anthropic · Claude",
    category: "AI Models",
    desc: "Long-context analysis and safe tool use for the Second Brain and case summaries.",
    color: "#d97757",
    mono: "C",
    defaultConnected: true,
    powers: "Second Brain analysis",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    category: "AI Models",
    desc: "Natural voice for 24/7 intake and client reminder calls.",
    color: "#e0e0e0",
    mono: "11",
    defaultConnected: true,
    powers: "Intake voice",
  },
  {
    id: "gemini",
    name: "Google · Gemini",
    category: "AI Models",
    desc: "Multimodal analysis for marketing creative and document insight.",
    color: "#4285f4",
    mono: "G",
    powers: "Marketing intelligence",
  },
  // Case Management
  {
    id: "litify",
    name: "Litify",
    category: "Case Management",
    desc: "Two-way sync of matters, intakes, and activity for Salesforce-based PI firms.",
    color: "#1b4dff",
    mono: "Lt",
    defaultConnected: true,
    powers: "System of record",
  },
  {
    id: "filevine",
    name: "Filevine",
    category: "Case Management",
    desc: "Case files, deadlines, and docs synced with AI Workers.",
    color: "#00c389",
    mono: "Fv",
    defaultConnected: true,
    powers: "System of record",
  },
  {
    id: "casepeer",
    name: "CASEpeer",
    category: "Case Management",
    desc: "PI-native case management connection for intakes and status.",
    color: "#0ea5e9",
    mono: "Cp",
    powers: "System of record",
  },
  {
    id: "cloudlex",
    name: "CloudLex",
    category: "Case Management",
    desc: "Cloud case data for PI workflows and demand tracking.",
    color: "#6366f1",
    mono: "CL",
    powers: "System of record",
  },
  {
    id: "neos",
    name: "Neos",
    category: "Case Management",
    desc: "Modern legal CMS sync for matters and contacts.",
    color: "#f59e0b",
    mono: "Ne",
    powers: "System of record",
  },
  {
    id: "clio",
    name: "Clio Grow / Manage",
    category: "Case Management",
    desc: "Intake (Grow) and matter management (Manage) in one connection.",
    color: "#00a1e0",
    mono: "Cl",
    powers: "System of record",
  },
  // Comms
  {
    id: "ringcentral",
    name: "RingCentral",
    category: "Comms",
    desc: "Answer and place intake calls through your firm numbers.",
    color: "#ff8800",
    mono: "RC",
    defaultConnected: true,
    powers: "Phone intake",
  },
  {
    id: "twilio",
    name: "Twilio",
    category: "Comms",
    desc: "SMS status updates, reminders, and voice fallback.",
    color: "#f22f46",
    mono: "Tw",
    defaultConnected: true,
    powers: "SMS + voice",
  },
  {
    id: "gmail",
    name: "Gmail",
    category: "Comms",
    desc: "Read, draft and send client and adjuster email from AI Workers.",
    color: "#ea4335",
    mono: "@",
    defaultConnected: true,
    powers: "Email",
  },
  {
    id: "slack",
    name: "Slack",
    category: "Comms",
    desc: "Partner alerts and Second Brain nudges in firm channels.",
    color: "#611f69",
    mono: "S",
    powers: "Team alerts",
  },
  // Productivity
  {
    id: "google-workspace",
    name: "Google Workspace",
    category: "Productivity",
    desc: "Calendar, Drive, and Gmail for the whole firm.",
    color: "#4285f4",
    mono: "Gw",
    defaultConnected: true,
    powers: "Calendar & docs",
  },
  {
    id: "microsoft-365",
    name: "Microsoft 365",
    category: "Productivity",
    desc: "Outlook, Teams, and OneDrive for Microsoft-first firms.",
    color: "#00a4ef",
    mono: "M365",
    powers: "Calendar & docs",
  },
  {
    id: "docusign",
    name: "DocuSign",
    category: "Productivity",
    desc: "Send retainers and medical releases for e-signature.",
    color: "#ffd700",
    mono: "DS",
    powers: "Retainers",
  },
  {
    id: "google-cal",
    name: "Google Calendar",
    category: "Productivity",
    desc: "Autonomous consult booking across intake calendars.",
    color: "#1a73e8",
    mono: "31",
    defaultConnected: true,
    powers: "Scheduling",
  },
  // Advertising
  {
    id: "google-ads",
    name: "Google Ads",
    category: "Advertising",
    desc: "Pull spend and map it to signed-case value in the Second Brain.",
    color: "#fbbc05",
    mono: "Ad",
    powers: "Ads vs. case value",
  },
  {
    id: "meta",
    name: "Meta Ads",
    category: "Advertising",
    desc: "Facebook & Instagram campaign data for PI lead gen.",
    color: "#0866ff",
    mono: "M",
    powers: "Paid social",
  },
  // Payments
  {
    id: "quickbooks",
    name: "QuickBooks",
    category: "Payments",
    desc: "Fee revenue and expense signals for financial health views.",
    color: "#2ca01c",
    mono: "QB",
    powers: "Financial signals",
  },
];

export const integrationById = (id: string): Integration | undefined =>
  INTEGRATIONS.find((i) => i.id === id);

export const INTEGRATION_CATEGORIES = [
  "AI Models",
  "Case Management",
  "Comms",
  "Productivity",
  "Advertising",
  "Payments",
] as const;
