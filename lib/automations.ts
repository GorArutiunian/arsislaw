import type { AgentId } from "./agents";
import { agentById } from "./agents";
import type { Profile } from "./profile";

export type Automation = {
  id: string;
  name: string;
  agent: AgentId;
  trigger: string;
  action: string;
  apps: string[];
  runsPerWeek: number;
  successRate: number;
  minutesSavedEach: number;
  defaultOn: boolean;
};

const CATALOG: Automation[] = [
  {
    id: "missed-intake",
    name: "24/7 intake rescue",
    agent: "intake",
    trigger: "Inbound call / web form / chat",
    action: "Answer EN/ES, qualify PI case, SOL + conflict check, book consult, file to CMS",
    apps: ["ringcentral", "filevine", "google-cal"],
    runsPerWeek: 320,
    successRate: 97,
    minutesSavedEach: 12,
    defaultOn: true,
  },
  {
    id: "after-hours",
    name: "After-hours lead capture",
    agent: "intake",
    trigger: "Call outside business hours",
    action: "Live answer, qualify, send retainer via DocuSign when ready",
    apps: ["twilio", "docusign", "litify"],
    runsPerWeek: 140,
    successRate: 95,
    minutesSavedEach: 15,
    defaultOn: true,
  },
  {
    id: "client-status",
    name: "Weekly client status",
    agent: "client_comms",
    trigger: "Every Monday 9:00am",
    action: "Send plain-English case status; escalate settle questions",
    apps: ["twilio", "gmail", "filevine"],
    runsPerWeek: 80,
    successRate: 96,
    minutesSavedEach: 8,
    defaultOn: true,
  },
  {
    id: "doc-chase",
    name: "Document collection",
    agent: "client_comms",
    trigger: "Missing client docs on open matter",
    action: "Request photos, IDs, wage docs; remind until complete",
    apps: ["twilio", "gmail"],
    runsPerWeek: 110,
    successRate: 92,
    minutesSavedEach: 6,
    defaultOn: true,
  },
  {
    id: "med-records",
    name: "Medical records chase",
    agent: "case_followup",
    trigger: "Record request older than 7 days",
    action: "Re-request from provider, log attempts, alert case manager",
    apps: ["filevine", "gmail"],
    runsPerWeek: 200,
    successRate: 90,
    minutesSavedEach: 10,
    defaultOn: true,
  },
  {
    id: "demand-deadline",
    name: "Demand deadline watch",
    agent: "case_followup",
    trigger: "Demand due within 10 days",
    action: "Flag gaps, nudge treatment summary, alert attorney",
    apps: ["litify", "slack"],
    runsPerWeek: 45,
    successRate: 99,
    minutesSavedEach: 25,
    defaultOn: true,
  },
  {
    id: "adjuster-nudge",
    name: "Adjuster follow-up",
    agent: "case_followup",
    trigger: "No carrier reply in 7 days",
    action: "Professional nudge + log in CMS",
    apps: ["gmail", "casepeer"],
    runsPerWeek: 95,
    successRate: 93,
    minutesSavedEach: 7,
    defaultOn: true,
  },
  {
    id: "pi-content",
    name: "PI content drumbeat",
    agent: "marketing",
    trigger: "Mon / Wed / Fri at 9:00am",
    action: "Draft social + blog for partner review",
    apps: ["meta", "gmail"],
    runsPerWeek: 3,
    successRate: 97,
    minutesSavedEach: 90,
    defaultOn: false,
  },
  {
    id: "review-ask",
    name: "Google review asks",
    agent: "marketing",
    trigger: "Matter marked settled / closed won",
    action: "Request Google review + thank-you",
    apps: ["twilio", "gmail"],
    runsPerWeek: 25,
    successRate: 88,
    minutesSavedEach: 5,
    defaultOn: true,
  },
  {
    id: "partner-brief",
    name: "Partner morning briefing",
    agent: "executive",
    trigger: "Daily at 7:30am",
    action: "Intake, deadlines, carrier stalls, calendar — one brief",
    apps: ["gmail", "google-cal", "slack"],
    runsPerWeek: 5,
    successRate: 99,
    minutesSavedEach: 30,
    defaultOn: true,
  },
];

export function buildAutomations(profile: Profile): Automation[] {
  const selected = new Set<AgentId>(
    profile.selectedAgents?.length
      ? profile.selectedAgents
      : (["intake", "client_comms", "case_followup"] as AgentId[])
  );
  return [...CATALOG].sort((a, b) => {
    const as = selected.has(a.agent) ? 0 : 1;
    const bs = selected.has(b.agent) ? 0 : 1;
    if (as !== bs) return as - bs;
    return b.runsPerWeek - a.runsPerWeek;
  });
}

export function automationAgentColor(a: Automation): string {
  return agentById(a.agent).color;
}
