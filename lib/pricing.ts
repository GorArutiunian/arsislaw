/** ARSIS Law — PI firm subscription tiers (from ARSIS PI Full Overview). */

export type PlanId = "solo" | "growth" | "scale" | "enterprise";

export type Plan = {
  id: PlanId;
  name: string;
  price: number | null;
  priceLabel: string;
  unit: string;
  attorneys: string;
  intakeCalls: string;
  blurb: string;
  features: string[];
  highlighted?: boolean;
};

export const SETUP_FEE = 2500;

export const PLANS: Plan[] = [
  {
    id: "solo",
    name: "Solo & Small",
    price: 1500,
    priceLabel: "$1,500",
    unit: "/ mo",
    attorneys: "1–5 attorneys",
    intakeCalls: "Up to 500 intake calls / mo",
    blurb: "Full AI Workers + Second Brain for boutique PI practices.",
    features: [
      "All 5 AI Workers",
      "Second Brain firm intelligence",
      "CMS integrations",
      "Expert Marketplace access",
      "30-day performance guarantee",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: 3000,
    priceLabel: "$3,000",
    unit: "/ mo",
    attorneys: "5–15 attorneys",
    intakeCalls: "Up to 1,500 intake calls / mo",
    blurb: "The plan most mid-size PI firms choose — ~120× ROI at typical results.",
    features: [
      "Everything in Solo & Small",
      "Higher call volume",
      "Priority onboarding",
      "Carrier & marketing ROI views",
      "Dedicated success check-ins",
    ],
    highlighted: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: 5000,
    priceLabel: "$5,000",
    unit: "/ mo",
    attorneys: "15+ attorneys",
    intakeCalls: "Unlimited intake calls",
    blurb: "Unlimited intake coverage for multi-office PI powerhouses.",
    features: [
      "Everything in Growth",
      "Unlimited intake volume",
      "Multi-office support",
      "Advanced attorney performance",
      "Custom reporting",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    priceLabel: "$8,000–$25,000",
    unit: "/ mo",
    attorneys: "Large / multi-state firms",
    intakeCalls: "Custom volume & SLAs",
    blurb: "Custom deployments, private integrations, and white-glove ops.",
    features: [
      "Custom AI Worker tuning",
      "Private CMS / SSO",
      "Dedicated success team",
      "Volume marketplace rates",
      "Security & bar-compliance review",
    ],
  },
];

/** Expert marketplace session range */
export const EXPERT_SESSION = {
  min: 300,
  max: 800,
  split: "70/30",
  splitNote: "Experts keep 70% · ARSIS 30%",
} as const;

/** Pick a plan from attorney count (team size used as proxy). */
export function planForTeamSize(attorneys: number): Plan {
  if (attorneys <= 5) return PLANS[0];
  if (attorneys <= 15) return PLANS[1];
  if (attorneys <= 40) return PLANS[2];
  return PLANS[3];
}

export function monthlyCostFor(
  helperCount: number,
  opts: { brain?: boolean; attorneys?: number } = {}
): number {
  const plan = planForTeamSize(opts.attorneys ?? Math.max(3, helperCount));
  return plan.price ?? 8000;
}

/** Human-readable estimate line for dashboards / onboarding. */
export function costLabel(helperCount: number, currency = "$"): string {
  const n = monthlyCostFor(helperCount, { brain: true });
  return `${currency}${n.toLocaleString()}/mo`;
}

/** Legacy shape used by recommend/estimateMonthly. */
export const PRICES = {
  helper: 0,
  secondBrain: 0,
  expertSession: 500,
  solo: 1500,
  growth: 3000,
  scale: 5000,
  setup: SETUP_FEE,
} as const;
