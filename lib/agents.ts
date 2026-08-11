import { getModel, type AIModel } from "./models";

export type AgentId =
  | "intake"
  | "client_comms"
  | "case_followup"
  | "marketing"
  | "executive";

export type AgentConfig = {
  tone: "formal" | "casual";
  dailyLimit: number;
  autoHandoff: boolean;
  /** Tools this helper is allowed to use (editable). */
  tools: string[];
};

export type Agent = {
  id: AgentId;
  name: string;
  role: string;
  /** Super-simple: what it does */
  does: string;
  /** Super-simple one-liner */
  tagline: string;
  description: string;
  helpsHumans: string;
  timeSaved: string;
  color: string;
  skills: string[];
  /** Concrete tools / apps it connects to (Google, CRM, etc.) */
  defaultTools: string[];
  defaultModelId: string;
  modelWhy: string;
  sampleTasks: string[];
  defaultConfig: Omit<AgentConfig, "tools">;
};

export const AGENTS: Agent[] = [
  {
    id: "intake",
    name: "Intake Worker",
    role: "24/7 case intake",
    does: "Answers every call and chat, qualifies PI cases, and books consults into your CMS.",
    tagline: "Never miss an intake call — English or Spanish, day or night.",
    description:
      "Answers every inbound call and form 24/7 in English and Spanish, qualifies personal injury cases, checks statute of limitations and conflicts, books the calendar, and files the matter into Litify, Filevine, CASEpeer, or your CMS.",
    helpsHumans: "Attorneys and intake staff take signed retainers — not voicemail clean-up.",
    timeSaved: "~20 hrs / week",
    color: "#41e0ff",
    skills: ["EN/ES answering", "PI qualification", "SOL & conflicts", "Calendar booking", "CMS filing"],
    defaultTools: ["RingCentral / Twilio", "Litify / Filevine", "Google Calendar", "DocuSign"],
    defaultModelId: "gpt-flagship",
    modelWhy: "Strong tool use for intake scripts and CMS writes.",
    sampleTasks: [
      "Qualified a rear-end MVA in Spanish at 11:42pm",
      "Flagged SOL risk · escalated to partner",
      "Booked consult · filed lead in Filevine",
    ],
    defaultConfig: { tone: "formal", dailyLimit: 500, autoHandoff: true },
  },
  {
    id: "client_comms",
    name: "Client Communications",
    role: "Client status & care",
    does: "Sends status updates, answers settle questions, collects docs, and escalates when needed.",
    tagline: "Every client knows where their case stands — without ringing your staff.",
    description:
      "Handles routine client status updates, settlement questions, document collection, appointment reminders, and smart escalations so your team only jumps in when judgment matters.",
    helpsHumans: "Paralegals spend time on case work — not the same status call fifty times a day.",
    timeSaved: "~15 hrs / week",
    color: "#ff5ce1",
    skills: ["Status updates", "Settle Q&A", "Doc collection", "Reminders", "Escalations"],
    defaultTools: ["Twilio SMS", "Gmail", "CMS", "WhatsApp"],
    defaultModelId: "claude-flagship",
    modelWhy: "Warm, careful tone for injured clients.",
    sampleTasks: [
      "Sent weekly status to 48 open clients",
      "Collected signed medical release",
      "Escalated settlement question to attorney",
    ],
    defaultConfig: { tone: "casual", dailyLimit: 400, autoHandoff: true },
  },
  {
    id: "case_followup",
    name: "Case Follow-up",
    role: "Records & deadlines",
    does: "Chases medical records, tracks treatment, watches demand deadlines, and nudges adjusters.",
    tagline: "Medical records, demands, and adjusters — chased without the spreadsheet chaos.",
    description:
      "Tracks medical record requests, treatment milestones, demand-package deadlines, and insurance adjuster follow-ups so cases keep moving and statutes never sneak up.",
    helpsHumans: "Case managers close files faster — not drown in record chase.",
    timeSaved: "~18 hrs / week",
    color: "#867dff",
    skills: ["Medical records", "Treatment tracking", "Demand deadlines", "Adjuster follow-up"],
    defaultTools: ["Filevine / Litify", "Gmail", "DocuSign", "Google Drive"],
    defaultModelId: "claude-flagship",
    modelWhy: "Long-context tracking across case timelines.",
    sampleTasks: [
      "Requested records from 6 providers",
      "Flagged demand due in 5 days",
      "Nudged GEICO adjuster on stalled claim",
    ],
    defaultConfig: { tone: "formal", dailyLimit: 250, autoHandoff: true },
  },
  {
    id: "marketing",
    name: "Marketing Worker",
    role: "PI growth engine",
    does: "Runs PI social, blog, email, Google reviews, and Ads spend vs. case value.",
    tagline: "Marketing that ties spend to signed cases — not vanity clicks.",
    description:
      "Creates personal-injury social posts, blog drafts, and email nurtures; requests Google reviews; and shows Google Ads / Meta spend against signed-case value so partners see real ROI.",
    helpsHumans: "Partners decide budget — Marketing Worker does the drumbeat.",
    timeSaved: "~10 hrs / week",
    color: "#ffb347",
    skills: ["PI content", "Email nurture", "Google reviews", "Ads vs. case value"],
    defaultTools: ["Google Ads", "Meta", "Gmail", "Google Business Profile"],
    defaultModelId: "gemini-flagship",
    modelWhy: "Strong creative + performance reading.",
    sampleTasks: [
      "Published MVA blog draft for review",
      "Requested 12 Google reviews from settled clients",
      "Flagged $4.2K ad spend with weak case yield",
    ],
    defaultConfig: { tone: "casual", dailyLimit: 80, autoHandoff: false },
  },
  {
    id: "executive",
    name: "Executive Assistant",
    role: "Partner ops",
    does: "Daily briefing, calendar triage, partner drafts, and case summaries.",
    tagline: "Partners walk in knowing the firm — inbox and calendar already sorted.",
    description:
      "Delivers a morning firm briefing, protects partner calendars, drafts emails and memos, and summarizes case status so leadership stays ahead without living in the CMS.",
    helpsHumans: "Partners practice law and lead — not dig through overnight noise.",
    timeSaved: "~12 hrs / week",
    color: "#a6ff4d",
    skills: ["Daily briefing", "Calendar", "Partner drafts", "Case summaries"],
    defaultTools: ["Gmail", "Google Calendar / Outlook", "CMS", "Slack"],
    defaultModelId: "claude-flagship",
    modelWhy: "Judgment on what to escalate to partners.",
    sampleTasks: [
      "8:00am firm briefing ready",
      "Drafted partner reply on mediation offer",
      "Summarized 3 cases before court call",
    ],
    defaultConfig: { tone: "formal", dailyLimit: 100, autoHandoff: true },
  },
];

export const AGENT_IDS = AGENTS.map((a) => a.id);

export const agentById = (id: AgentId) => AGENTS.find((a) => a.id === id)!;

export function agentModel(agent: Agent, overrideId?: string): AIModel {
  return getModel(overrideId ?? agent.defaultModelId);
}

export function fullAgentConfig(
  agent: Agent,
  override?: Partial<AgentConfig>
): AgentConfig {
  return {
    tone: override?.tone ?? agent.defaultConfig.tone,
    dailyLimit: override?.dailyLimit ?? agent.defaultConfig.dailyLimit,
    autoHandoff: override?.autoHandoff ?? agent.defaultConfig.autoHandoff,
    tools: override?.tools ?? [...agent.defaultTools],
  };
}
