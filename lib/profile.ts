import type { AgentId, AgentConfig } from "./agents";
import type { Region } from "./regions";

export type Industry =
  | "personal_injury"
  | "mass_tort"
  | "workers_comp"
  | "medical_malpractice"
  | "auto_accident"
  | "premises"
  | "product_liability"
  | "employment"
  | "family"
  | "criminal"
  | "immigration"
  | "other_legal"
  | "other";

export type CustomerType = "b2b" | "b2c" | "both";

export type Profile = {
  businessName: string;
  industry: Industry;
  /** Plain-English: what the firm actually does */
  whatYouDo: string;
  customers: CustomerType;
  region: Region;
  teamSize: number;
  leadsPerMonth: number;
  /** Hours the team loses to busywork each week */
  hoursLostPerWeek: number;
  tools: string[];
  /** How they get clients today */
  getCustomers: string[];
  painPoints: string[];
  outcomes: string[];
  /** Affirmed: ARSIS helps people, does not replace them */
  helpsTeam: boolean;
  selectedAgents: AgentId[];
  /** Extra specialty helpers from the catalog (beyond the 5 core). */
  selectedCatalogIds: string[];
  agentModels: Partial<Record<AgentId, string>>;
  agentConfigs: Partial<Record<AgentId, AgentConfig>>;
  hasCRM: boolean;
  createdAt: number;
};

export const INDUSTRY_LABELS: Record<Industry, string> = {
  personal_injury: "Personal Injury",
  mass_tort: "Mass Tort / Class Action",
  workers_comp: "Workers' Compensation",
  medical_malpractice: "Medical Malpractice",
  auto_accident: "Auto / Motor Vehicle",
  premises: "Premises Liability",
  product_liability: "Product Liability",
  employment: "Employment Law",
  family: "Family Law",
  criminal: "Criminal Defense",
  immigration: "Immigration",
  other_legal: "Other Legal Practice",
  other: "Something else",
};

/** Short blurbs for industry chips */
export const INDUSTRY_BLURBS: Record<Industry, string> = {
  personal_injury: "You help injured people recover damages",
  mass_tort: "You litigate large multi-plaintiff matters",
  workers_comp: "You represent injured workers",
  medical_malpractice: "You handle medical negligence cases",
  auto_accident: "You focus on car, truck & motorcycle crashes",
  premises: "You handle slip-and-fall & property injuries",
  product_liability: "You sue over defective products",
  employment: "You handle workplace disputes",
  family: "You help families through legal change",
  criminal: "You defend clients in criminal matters",
  immigration: "You guide clients through immigration",
  other_legal: "Another practice area — tell us more",
  other: "Tell us in the next step",
};

const ALL_FIVE: AgentId[] = [
  "intake",
  "client_comms",
  "case_followup",
  "marketing",
  "executive",
];

export const DEFAULT_PROFILE: Profile = {
  businessName: "Summit Injury Law",
  industry: "personal_injury",
  whatYouDo: "We represent injury victims across auto, premises, and workplace cases",
  customers: "b2c",
  region: "us",
  teamSize: 10,
  leadsPerMonth: 400,
  hoursLostPerWeek: 40,
  tools: ["filevine", "gmail", "google-cal", "ringcentral", "google-ads"],
  getCustomers: ["inbound", "referrals", "ads"],
  painPoints: ["missed-calls", "too-much-admin", "no-visibility"],
  outcomes: ["answer-calls", "save-time", "clear-numbers"],
  helpsTeam: true,
  selectedAgents: [...ALL_FIVE],
  selectedCatalogIds: [],
  agentModels: {},
  agentConfigs: {},
  hasCRM: true,
  createdAt: Date.now(),
};

const KEY = "arsis_law_profile";

const LEGACY_AGENT_MAP: Record<string, AgentId> = {
  operations: "intake",
  sales: "intake",
  voice: "intake",
  support: "client_comms",
  nurture: "client_comms",
  scheduling: "case_followup",
  research: "case_followup",
  reporting: "executive",
  executive: "executive",
  marketing: "marketing",
};

function normalizeAgentIds(ids: unknown): AgentId[] {
  if (!Array.isArray(ids)) return DEFAULT_PROFILE.selectedAgents;
  const valid = new Set(ALL_FIVE);
  const mapped = ids
    .map((id) => {
      const s = String(id);
      if (valid.has(s as AgentId)) return s as AgentId;
      return LEGACY_AGENT_MAP[s];
    })
    .filter((id): id is AgentId => !!id);
  return mapped.length ? Array.from(new Set(mapped)) : DEFAULT_PROFILE.selectedAgents;
}

export function loadProfile(): Profile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw =
      localStorage.getItem(KEY) ?? localStorage.getItem("arsis_profile");
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    const industry =
      parsed.industry && parsed.industry in INDUSTRY_LABELS
        ? (parsed.industry as Industry)
        : DEFAULT_PROFILE.industry;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      industry,
      whatYouDo: parsed.whatYouDo ?? DEFAULT_PROFILE.whatYouDo,
      customers: parsed.customers ?? DEFAULT_PROFILE.customers,
      region: parsed.region ?? "us",
      hoursLostPerWeek: parsed.hoursLostPerWeek ?? DEFAULT_PROFILE.hoursLostPerWeek,
      getCustomers: parsed.getCustomers ?? DEFAULT_PROFILE.getCustomers,
      helpsTeam: parsed.helpsTeam ?? true,
      agentModels: parsed.agentModels ?? {},
      agentConfigs: parsed.agentConfigs ?? {},
      selectedAgents: normalizeAgentIds(parsed.selectedAgents),
      selectedCatalogIds:
        parsed.selectedCatalogIds ?? DEFAULT_PROFILE.selectedCatalogIds,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(p: Profile) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function clearProfile() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
  localStorage.removeItem("arsis_profile");
}

/** Industry seed ranking (first = strongest default). */
export const INDUSTRY_DEFAULT_AGENTS: Record<Industry, AgentId[]> = {
  personal_injury: ALL_FIVE,
  mass_tort: ["intake", "case_followup", "client_comms", "executive", "marketing"],
  workers_comp: ["intake", "case_followup", "client_comms", "executive", "marketing"],
  medical_malpractice: [
    "intake",
    "case_followup",
    "client_comms",
    "executive",
    "marketing",
  ],
  auto_accident: ALL_FIVE,
  premises: ALL_FIVE,
  product_liability: [
    "intake",
    "case_followup",
    "client_comms",
    "marketing",
    "executive",
  ],
  employment: ["intake", "client_comms", "executive", "marketing", "case_followup"],
  family: ["intake", "client_comms", "executive", "case_followup", "marketing"],
  criminal: ["intake", "client_comms", "executive", "case_followup", "marketing"],
  immigration: ["intake", "client_comms", "executive", "marketing", "case_followup"],
  other_legal: ALL_FIVE,
  other: ALL_FIVE,
};
