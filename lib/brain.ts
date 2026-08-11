import { INDUSTRY_LABELS, type Profile } from "./profile";

export type BrainAnswer = {
  headline: string;
  body: string;
  findings: { label: string; detail: string; severity: "good" | "warn" | "bad" }[];
  action?: { label: string; kind: "agent" | "expert" };
};

type Topic = {
  keywords: string[];
  build: (p: Profile) => BrainAnswer;
};

const TOPICS: Topic[] = [
  {
    keywords: [
      "pipeline",
      "conversion",
      "signed",
      "intake",
      "funnel",
      "leads",
      "calls",
    ],
    build: (p) => ({
      headline: `Pipeline & conversion for ${p.businessName}`,
      body: `You handled ~${p.leadsPerMonth} intake opportunities this month. Conversion sits near industry baseline (~8.75%) — firms on ARSIS typically lift to 14–18% within 90 days by answering first and never dropping follow-up.`,
      findings: [
        {
          label: "Missed after-hours",
          detail: `~${Math.round(p.leadsPerMonth * 0.22)} calls hit voicemail after 6pm — 78% of injured callers hire the first firm that responds.`,
          severity: "bad",
        },
        {
          label: "Speed-to-lead",
          detail: "Median first answer is 18+ minutes on human-only days vs under 2 minutes with Intake Worker.",
          severity: "warn",
        },
        {
          label: "Signed retainers",
          detail: `At 8.75% conversion you sign ~${Math.round(p.leadsPerMonth * 0.0875)} cases/mo. A 14% conversion adds ~${Math.round(p.leadsPerMonth * 0.0525)} more.`,
          severity: "warn",
        },
      ],
      action: { label: "Deploy Intake Worker 24/7", kind: "agent" },
    }),
  },
  {
    keywords: [
      "case",
      "operations",
      "medical",
      "records",
      "demand",
      "treatment",
      "admin",
    ],
    build: (p) => ({
      headline: "Case operations need attention",
      body: `Across a ${p.teamSize}-attorney firm, roughly 40% of staff week goes to medical records, status updates, and adjuster chase. Here's where you're leaking days.`,
      findings: [
        {
          label: "Medical records",
          detail: `${Math.round(p.leadsPerMonth * 0.35)} open record requests older than 14 days.`,
          severity: "bad",
        },
        {
          label: "Demand deadlines",
          detail: "3 demands due within 10 days with incomplete treatment summaries.",
          severity: "warn",
        },
        {
          label: "Client status",
          detail: `${Math.round(p.teamSize * 4)} clients had no proactive update in 21+ days.`,
          severity: "warn",
        },
      ],
      action: { label: "Turn on Case Follow-up Worker", kind: "agent" },
    }),
  },
  {
    keywords: ["marketing", "roi", "ads", "google", "spend", "seo", "cpl"],
    build: (p) => ({
      headline: "Marketing ROI — spend vs. signed cases",
      body: "I matched Google Ads and Meta spend to signed retainers and fee value — not just form fills.",
      findings: [
        {
          label: "Google Ads",
          detail: "Cost per signed case is healthy on MVA keywords; premises keywords are burning budget.",
          severity: "warn",
        },
        {
          label: "Reviews",
          detail: "Google rating strong, but only 18% of settled clients were asked for a review.",
          severity: "warn",
        },
        {
          label: "Referral share",
          detail: "Referrals convert 2.1× paid — worth a thank-you + nurture loop.",
          severity: "good",
        },
      ],
      action: { label: "Book a Legal Marketing Strategist", kind: "expert" },
    }),
  },
  {
    keywords: ["insurance", "carrier", "adjuster", "geico", "state farm", "allstate"],
    build: (p) => ({
      headline: "Insurance carrier intelligence",
      body: `Here's how carriers are treating ${p.businessName} this quarter — settlement speed, offer quality, and stall patterns.`,
      findings: [
        {
          label: "Slow payers",
          detail: "Two carriers average 41+ days past demand with no meaningful offer.",
          severity: "bad",
        },
        {
          label: "Best settling",
          detail: "One regional carrier settles 28% faster than your portfolio average.",
          severity: "good",
        },
        {
          label: "Lowball pattern",
          detail: "Initial offers on soft-tissue MVAs are 22% below your 12-month mean.",
          severity: "warn",
        },
      ],
      action: { label: "Have Case Follow-up nudge adjusters", kind: "agent" },
    }),
  },
  {
    keywords: ["attorney", "performance", "lawyer", "caseload", "partner"],
    build: (p) => ({
      headline: "Attorney performance snapshot",
      body: `Across ${p.teamSize} attorneys: caseload balance, time-to-demand, and settlement velocity.`,
      findings: [
        {
          label: "Caseload skew",
          detail: "Top quartile carries 1.8× the open matters of the bottom quartile.",
          severity: "warn",
        },
        {
          label: "Time-to-demand",
          detail: "Median 94 days — 12 days slower than your peer benchmark.",
          severity: "warn",
        },
        {
          label: "Settlement win",
          detail: "Two attorneys beat firm average fee recovery by 15%+ this quarter.",
          severity: "good",
        },
      ],
    }),
  },
  {
    keywords: [
      "financial",
      "finance",
      "cash",
      "revenue",
      "fee",
      "money",
      "profit",
      "health",
    ],
    build: (p) => ({
      headline: "Financial health of the firm",
      body: `For a typical ~10-attorney, ~$8M revenue PI firm profile scaled to ${p.businessName}: conversion lift is the highest-leverage lever.`,
      findings: [
        {
          label: "Missed intake cost",
          detail: "At peer averages, unanswered intake can represent ~$2.6M annual fee leakage for a 10-attorney firm.",
          severity: "bad",
        },
        {
          label: "ARSIS lift (90 days)",
          detail: "+~20 signed cases/mo and ~$360K monthly fee revenue at 14–18% conversion is typical for Growth-plan firms.",
          severity: "good",
        },
        {
          label: "ROI",
          detail: "At $3,000/mo, that impact is on the order of ~120× return.",
          severity: "good",
        },
      ],
      action: { label: "Book a PI-Focused Fractional CFO", kind: "expert" },
    }),
  },
  {
    keywords: ["bad", "wrong", "problem", "performing", "worst", "attention", "broken"],
    build: (p) => ({
      headline: "Three areas need your attention",
      body: `I've analyzed ${p.businessName} against PI benchmarks. Here's where you're leaking the most value.`,
      findings: [
        {
          label: "Intake speed",
          detail: "After-hours and overflow calls are still hiring the firm that answers first.",
          severity: "bad",
        },
        {
          label: "Admin load",
          detail: "~40% of the week is records chase and status calls — Case Follow-up + Client Comms fix this.",
          severity: "warn",
        },
        {
          label: "Blind spots",
          detail: "Marketing source quality and carrier patterns aren't visible in one place yet.",
          severity: "warn",
        },
      ],
      action: { label: "Open Second Brain daily briefing", kind: "agent" },
    }),
  },
];

const FALLBACK = (p: Profile): BrainAnswer => ({
  headline: `Here's what I know about ${p.businessName}`,
  body: `I'm connected to your CMS, phones, calendar, ads, and case data — so I can answer almost anything about ${INDUSTRY_LABELS[p.industry].toLowerCase()} performance. Ask about pipeline & conversion, case operations, marketing ROI, carriers, attorney performance, or financial health.`,
  findings: [
    {
      label: "Intake",
      detail: `~${p.leadsPerMonth} opportunities/mo — speed-to-lead is your #1 lever.`,
      severity: "warn",
    },
    {
      label: "Operations",
      detail: "Record requests and client status updates still consume partner-billable time.",
      severity: "warn",
    },
    {
      label: "Opportunity",
      detail: "Firms like yours typically add ~20 signed cases/mo within 90 days on ARSIS.",
      severity: "good",
    },
  ],
});

export function askBrain(question: string, profile: Profile): BrainAnswer {
  const q = question.toLowerCase();
  for (const t of TOPICS) {
    if (t.keywords.some((k) => q.includes(k))) return t.build(profile);
  }
  return FALLBACK(profile);
}

export const SUGGESTED_QUESTIONS = [
  "How is our intake pipeline converting?",
  "Where are case operations stuck?",
  "What's our marketing ROI vs signed cases?",
  "Which insurance carriers are stalling us?",
  "How are attorneys performing on caseload?",
  "What's our financial health look like?",
];

export function dailyInsights(profile: Profile): BrainAnswer["findings"] {
  return [
    {
      label: "Opportunity",
      detail: `${Math.round(profile.leadsPerMonth * 0.05)} high-intent intake calls weren't answered live — enable Intake Worker overnight.`,
      severity: "warn",
    },
    {
      label: "Win",
      detail: "Client Communications cleared 40+ status questions without attorney interrupt.",
      severity: "good",
    },
    {
      label: "Risk",
      detail: "2 demand packages due this week still missing key records — Case Follow-up flagged them.",
      severity: "bad",
    },
    {
      label: "Efficiency",
      detail: `Your AI Workers saved an estimated ${Math.round(profile.teamSize * 3.2)} hours this week.`,
      severity: "good",
    },
  ];
}
