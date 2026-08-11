import type { AgentId } from "./agents";
import { AGENTS, agentById } from "./agents";
import { getModel } from "./models";
import {
  INDUSTRY_DEFAULT_AGENTS,
  INDUSTRY_LABELS,
  type Profile,
} from "./profile";
import { getRegion, ANNUAL_WORK_HOURS } from "./regions";
import {
  pickCatalogHelpers,
  recommendHelperCount,
  type CatalogHelper,
} from "./helperCatalog";
import {
  monthlyCostFor,
  planForTeamSize,
  PRICES,
  SETUP_FEE,
} from "./pricing";

export type AgentRec = {
  id: AgentId;
  name: string;
  role: string;
  reason: string;
  modelWhy: string;
  modelId: string;
  modelName: string;
  modelProvider: string;
  priority: "core" | "recommended" | "optional";
  matchScore: number;
  hoursPerWeek: number;
  annualSaving: number;
  recommended: boolean;
};

export type CatalogRec = {
  id: string;
  name: string;
  role: string;
  reason: string;
  hoursPerWeek: number;
  annualSaving: number;
  recommended: boolean;
  matchScore: number;
};

export type Recommendation = {
  agents: AgentRec[];
  catalogHelpers: CatalogRec[];
  /** Core agent ids recommended */
  recommendedIds: AgentId[];
  /** Catalog helper ids recommended */
  recommendedCatalogIds: string[];
  /** Total helpers suggested for this firm */
  totalRecommended: number;
  currency: string;
  regionLabel: string;
  headline: string;
  summary: string;
};

const PAIN_TO_AGENT: Record<string, AgentId> = {
  "slow-response": "intake",
  "follow-ups": "case_followup",
  scheduling: "intake",
  "cold-outbound": "marketing",
  "too-much-admin": "case_followup",
  "support-load": "client_comms",
  "weak-marketing": "marketing",
  "missed-calls": "intake",
  "stale-crm": "case_followup",
  "no-visibility": "executive",
  "team-overwhelmed": "executive",
  "forgetting-customers": "client_comms",
  "missed-intake": "intake",
  "medical-records": "case_followup",
  "carrier-blind": "executive",
};

const OUTCOME_TO_AGENT: Record<string, AgentId> = {
  "more-meetings": "intake",
  "faster-response": "intake",
  "save-time": "case_followup",
  "better-support": "client_comms",
  "more-leads": "marketing",
  "answer-calls": "intake",
  "help-team": "client_comms",
  "clear-numbers": "executive",
  "never-miss": "case_followup",
  "more-signed": "intake",
};

function agentHours(id: AgentId, p: Profile): number {
  const L = p.leadsPerMonth;
  const T = p.teamSize;
  const boost = Math.max(0, (p.hoursLostPerWeek ?? 0) / 80);
  let base = 8;
  switch (id) {
    case "intake":
      base = Math.round(16 + L * 0.04);
      break;
    case "client_comms":
      base = Math.round(10 + L * 0.02 + T * 0.15);
      break;
    case "case_followup":
      base = Math.round(14 + L * 0.025 + T * 0.2);
      break;
    case "marketing":
      base = Math.round(8 + T * 0.12);
      break;
    case "executive":
      base = Math.round(8 + T * 0.25);
      break;
    default:
      base = 8;
  }
  return Math.round(base * (1 + boost * 0.35));
}

function catalogHours(p: Profile): number {
  const boost = Math.max(0, (p.hoursLostPerWeek ?? 0) / 100);
  return Math.max(2, Math.round(3 + p.leadsPerMonth * 0.004 + boost * 2));
}

function reasonFor(id: AgentId, p: Profile): string {
  const a = agentById(id);
  const industry = INDUSTRY_LABELS[p.industry].toLowerCase();
  const map: Record<AgentId, string> = {
    intake: `For a ${industry} firm with ~${p.leadsPerMonth} intake calls/mo — answer first, qualify, book. ${a.helpsHumans}`,
    client_comms: `Keeps every open client informed without burning paralegals. ${a.helpsHumans}`,
    case_followup: `Chases records, treatment, and demands across a ${p.teamSize}-attorney firm. ${a.helpsHumans}`,
    marketing: `Ties ads and content to signed-case value. ${a.helpsHumans}`,
    executive: `Gives partners a daily firm picture. ${a.helpsHumans}`,
  };
  return map[id];
}

export function recommend(profile: Profile): Recommendation {
  const region = getRegion(profile.region);
  const hourlyRate = region.adminAnnualCost / ANNUAL_WORK_HOURS;
  const totalNeeded = recommendHelperCount(
    profile.teamSize,
    profile.leadsPerMonth
  );

  const score = new Map<AgentId, number>();
  AGENTS.forEach((a) => score.set(a.id, 1));
  const add = (id: AgentId, n: number) =>
    score.set(id, (score.get(id) ?? 0) + n);

  INDUSTRY_DEFAULT_AGENTS[profile.industry].forEach((id, i) => add(id, 6 - i));
  profile.painPoints.forEach((p) => {
    const a = PAIN_TO_AGENT[p];
    if (a) add(a, 4);
  });
  profile.outcomes.forEach((o) => {
    const a = OUTCOME_TO_AGENT[o];
    if (a) add(a, 4);
  });

  // PI firms almost always need intake first
  add("intake", 5);
  if (profile.leadsPerMonth > 200) add("intake", 3);
  if (profile.leadsPerMonth > 500) add("client_comms", 2);
  if (profile.hoursLostPerWeek >= 25) add("case_followup", 3);
  if (profile.teamSize >= 8) add("executive", 2);
  if (profile.getCustomers.includes("ads")) add("marketing", 3);

  const ranked = AGENTS.map((a) => ({ id: a.id, s: score.get(a.id) ?? 0 })).sort(
    (a, b) => b.s - a.s
  );
  const maxScore = Math.max(1, ...ranked.map((r) => r.s));

  const coreRecCount = Math.min(AGENTS.length, totalNeeded);
  const recommendedIds = ranked.slice(0, coreRecCount).map((r) => r.id);

  const agents: AgentRec[] = ranked.map(({ id, s }, i) => {
    const a = agentById(id);
    const modelId = profile.agentModels?.[id] ?? a.defaultModelId;
    const model = getModel(modelId);
    const hoursPerWeek = agentHours(id, profile);
    const annualSaving = Math.round(hoursPerWeek * 52 * hourlyRate);
    const recommended = recommendedIds.includes(id);
    return {
      id,
      name: a.name,
      role: a.role,
      reason: reasonFor(id, profile),
      modelWhy: a.modelWhy,
      modelId: model.id,
      modelName: model.name,
      modelProvider: model.provider,
      matchScore: Math.min(98, Math.round(52 + (s / maxScore) * 46)),
      hoursPerWeek,
      annualSaving,
      recommended,
      priority: recommended ? (i === 0 ? "core" : "recommended") : "optional",
    };
  });

  const catalogCount = Math.max(0, totalNeeded - coreRecCount);
  const picked = pickCatalogHelpers(profile.industry, catalogCount);
  const cHours = catalogHours(profile);
  const catalogHelpers: CatalogRec[] = picked.map((h: CatalogHelper, i) => ({
    id: h.id,
    name: h.name,
    role: h.role,
    reason: `${h.blurb} Sized for a ${profile.teamSize}-attorney firm.`,
    hoursPerWeek: cHours,
    annualSaving: Math.round(cHours * 52 * hourlyRate),
    recommended: true,
    matchScore: Math.min(96, 88 - Math.floor(i / 5)),
  }));
  const recommendedCatalogIds = catalogHelpers.map((h) => h.id);
  const plan = planForTeamSize(profile.teamSize);

  return {
    agents,
    catalogHelpers,
    recommendedIds,
    recommendedCatalogIds,
    totalRecommended: recommendedIds.length + recommendedCatalogIds.length,
    currency: region.currency,
    regionLabel: region.label,
    headline: `Your ARSIS Law stack for ${profile.businessName}`,
    summary: `For a ${profile.teamSize}-attorney ${INDUSTRY_LABELS[
      profile.industry
    ].toLowerCase()} firm in ${region.label}, the ${plan.name} plan ($${
      plan.price?.toLocaleString() ?? "custom"
    }/mo) covers your AI Workers, Second Brain, and marketplace access. Your lawyers stay in charge of clients and strategy.`,
  };
}

export function sumSavings(
  agents: AgentRec[],
  selected: Set<string>,
  catalog: CatalogRec[] = []
) {
  const chosenCore = agents.filter((a) => selected.has(a.id));
  const chosenCat = catalog.filter((a) => selected.has(a.id));
  const hoursPerWeek =
    chosenCore.reduce((n, a) => n + a.hoursPerWeek, 0) +
    chosenCat.reduce((n, a) => n + a.hoursPerWeek, 0);
  const annualSaving =
    chosenCore.reduce((n, a) => n + a.annualSaving, 0) +
    chosenCat.reduce((n, a) => n + a.annualSaving, 0);
  const equivalentHires = Math.max(1, Math.round(hoursPerWeek / 30));
  return {
    hoursPerWeek,
    annualSaving,
    equivalentHires,
    count: chosenCore.length + chosenCat.length,
  };
}

/** Label for plan (packages by firm size). */
export function planFor(count: number): string {
  const plan = planForTeamSize(Math.max(3, count));
  return plan.name;
}

export function estimateMonthly(helperCount: number, attorneys?: number) {
  const atts = attorneys ?? Math.max(5, helperCount);
  const plan = planForTeamSize(atts);
  const total = monthlyCostFor(helperCount, { attorneys: atts, brain: true });
  return {
    helpers: helperCount,
    helperUnit: 0,
    brain: 0,
    plan: plan.name,
    planId: plan.id,
    setup: SETUP_FEE,
    total,
  };
}

export { monthlyCostFor, PRICES, SETUP_FEE, planForTeamSize };
