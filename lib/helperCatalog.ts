/**
 * PI specialty helper catalog — specialized workers beyond the 5 core AI Workers.
 */

export const HELPER_LIBRARY_SIZE = 120;

const ROLES = [
  "Medical records chaser",
  "Demand package prep",
  "Adjuster follow-up",
  "Intake qualifier",
  "Spanish intake",
  "SOL monitor",
  "Conflict checker",
  "Client status updater",
  "Treatment tracker",
  "Lien reconciler",
  "Google review asker",
  "Referral thank-you",
  "Deposition prep briefer",
  "Court date reminder",
  "Settlement offer logger",
  "Provider fax chase",
  "Police report requester",
  "UM/UIM coverage checker",
  "Wage loss calculator assist",
  "Mediation prep summarizer",
];

const INDUSTRY_PREFIXES = [
  "PI",
  "Auto accident",
  "Premises",
  "Workers' comp",
  "Med mal",
  "Mass tort",
  "Product liability",
  "Truck accident",
  "Motorcycle",
  "Wrongful death",
  "Dog bite",
  "Nursing home",
  "Birth injury",
  "Catastrophic injury",
  "Insurance bad faith",
];

export type CatalogHelper = {
  id: string;
  name: string;
  industry: string;
  role: string;
  blurb: string;
};

/** Deterministic specialty helper library for UI / marketplace. */
export function buildHelperCatalog(count = HELPER_LIBRARY_SIZE): CatalogHelper[] {
  const out: CatalogHelper[] = [];
  let n = 0;
  while (out.length < count) {
    const industry = INDUSTRY_PREFIXES[n % INDUSTRY_PREFIXES.length];
    const role = ROLES[Math.floor(n / INDUSTRY_PREFIXES.length) % ROLES.length];
    const idx = out.length + 1;
    out.push({
      id: `helper-${idx}`,
      name: `${industry} ${role}`,
      industry,
      role,
      blurb: `Helps your ${industry.toLowerCase()} team with ${role.toLowerCase()} — lawyers keep strategy and clients.`,
    });
    n += 1;
  }
  return out;
}

export const HELPER_CATALOG = buildHelperCatalog(HELPER_LIBRARY_SIZE);

/**
 * How many workers to recommend for a PI firm.
 * Typically all 5 core; catalog extras for larger shops.
 */
export function recommendHelperCount(teamSize: number, leadsPerMonth: number): number {
  let n = 5;
  if (teamSize >= 15) n = 6;
  if (teamSize >= 30) n = 7;
  if (leadsPerMonth >= 800) n += 1;
  if (leadsPerMonth >= 1500) n += 1;
  return Math.min(8, Math.max(5, n));
}

/** Map profile industry id → catalog industry prefix for filtering. */
const INDUSTRY_TO_PREFIX: Record<string, string> = {
  personal_injury: "PI",
  mass_tort: "Mass tort",
  workers_comp: "Workers' comp",
  medical_malpractice: "Med mal",
  auto_accident: "Auto accident",
  premises: "Premises",
  product_liability: "Product liability",
  employment: "PI",
  family: "PI",
  criminal: "PI",
  immigration: "PI",
  other_legal: "PI",
  other: "PI",
};

/** Pick catalog helpers for an industry, then fill from the rest of the library. */
export function pickCatalogHelpers(
  industry: string,
  count: number
): CatalogHelper[] {
  if (count <= 0) return [];
  const prefix = INDUSTRY_TO_PREFIX[industry] ?? "PI";
  const primary = HELPER_CATALOG.filter((h) => h.industry === prefix);
  const rest = HELPER_CATALOG.filter((h) => h.industry !== prefix);
  return [...primary, ...rest].slice(0, count);
}
