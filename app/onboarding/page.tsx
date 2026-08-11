"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/primitives";
import { Background } from "@/components/Background";
import {
  DEFAULT_PROFILE,
  INDUSTRY_LABELS,
  INDUSTRY_BLURBS,
  saveProfile,
  type CustomerType,
  type Industry,
  type Profile,
} from "@/lib/profile";
import { recommend, sumSavings, estimateMonthly } from "@/lib/recommend";
import { agentById, fullAgentConfig, type AgentId } from "@/lib/agents";
import { getModel, MODEL_CATALOG } from "@/lib/models";
import { REGIONS, type Region } from "@/lib/regions";

type Draft = {
  businessName: string;
  industry: Industry | null;
  whatYouDo: string;
  customers: CustomerType | null;
  region: Region | null;
  teamSize: number | null;
  leadsPerMonth: number | null;
  hoursLostPerWeek: number | null;
  tools: string[];
  getCustomers: string[];
  painPoints: string[];
  outcomes: string[];
  helpsTeam: boolean;
};

const ALL_INDUSTRIES = Object.keys(INDUSTRY_LABELS) as Industry[];

const teamSizes = [
  { label: "Solo", hint: "1–5 attorneys", value: 3 },
  { label: "Small firm", hint: "5–10 attorneys", value: 8 },
  { label: "Growth", hint: "10–15 attorneys", value: 12 },
  { label: "Scale", hint: "15–40 attorneys", value: 25 },
  { label: "Enterprise", hint: "40+ attorneys", value: 60 },
];

const leadRanges = [
  { label: "Under 100 calls", value: 60 },
  { label: "100–300", value: 200 },
  { label: "300–500", value: 400 },
  { label: "500–1,500", value: 900 },
  { label: "1,500+", value: 2000 },
];

const hoursLost = [
  { label: "A little", hint: "~5 hrs / week", value: 5 },
  { label: "Quite a bit", hint: "~15 hrs / week", value: 15 },
  { label: "A lot", hint: "~25 hrs / week", value: 25 },
  { label: "~40% of the week", hint: "~40 hrs / week on admin", value: 40 },
  { label: "More than one FTE", hint: "60+ hrs / week", value: 60 },
];

const customerTypes: { id: CustomerType; label: string; hint: string }[] = [
  { id: "b2c", label: "Injured individuals", hint: "Consumers — typical PI plaintiffs" },
  { id: "b2b", label: "Referral partners", hint: "Other firms, clinics, chiropractors" },
  { id: "both", label: "Both", hint: "Plaintiffs and referral partners" },
];

const getCustomerOptions = [
  { id: "inbound", label: "Website / SEO / organic search" },
  { id: "referrals", label: "Prior clients & attorney referrals" },
  { id: "ads", label: "Google / Meta / TV ads" },
  { id: "outbound", label: "Outbound / intake partners" },
  { id: "partners", label: "Medical / chiropractic partners" },
  { id: "walk-in", label: "Walk-ins / local reputation" },
  { id: "marketplace", label: "Lead vendors / aggregators" },
  { id: "other", label: "Something else" },
];

const toolOptions = [
  { id: "litify", label: "Litify" },
  { id: "filevine", label: "Filevine" },
  { id: "casepeer", label: "CASEpeer" },
  { id: "cloudlex", label: "CloudLex" },
  { id: "neos", label: "Neos" },
  { id: "clio", label: "Clio Grow / Manage" },
  { id: "ringcentral", label: "RingCentral" },
  { id: "gmail", label: "Gmail / Google Workspace" },
  { id: "microsoft-365", label: "Microsoft 365" },
  { id: "google-ads", label: "Google Ads" },
  { id: "docusign", label: "DocuSign" },
  { id: "none", label: "Spreadsheets / no dedicated CMS" },
];

const painOptions = [
  { id: "missed-calls", label: "We lose after-hours intake calls" },
  { id: "slow-response", label: "Speed-to-lead is too slow" },
  { id: "follow-ups", label: "Medical records & adjusters stall" },
  { id: "too-much-admin", label: "Team drowning in status / admin" },
  { id: "support-load", label: "Clients call constantly for updates" },
  { id: "weak-marketing", label: "Ads spend isn’t tied to signed cases" },
  { id: "no-visibility", label: "Flying blind on funnel & carriers" },
  { id: "stale-crm", label: "CMS / case data is messy" },
  { id: "team-overwhelmed", label: "Staff overwhelmed" },
  { id: "forgetting-customers", label: "Clients go quiet without updates" },
  { id: "cold-outbound", label: "Not enough qualified intakes" },
  { id: "scheduling", label: "Consult booking is a mess" },
];

const outcomeOptions = [
  { id: "answer-calls", label: "Never miss an intake call" },
  { id: "more-signed", label: "Sign more retainers" },
  { id: "save-time", label: "Give attorneys & staff hours back" },
  { id: "help-team", label: "Help my people — don’t replace them" },
  { id: "faster-response", label: "Answer injured callers instantly" },
  { id: "never-miss", label: "Never drop records or demand deadlines" },
  { id: "better-support", label: "Happier client communications" },
  { id: "more-leads", label: "Better marketing ROI" },
  { id: "clear-numbers", label: "See firm intelligence every morning" },
];

const TOTAL_STEPS = 12;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [done, setDone] = useState(false);
  const [draft, setDraft] = useState<Draft>({
    businessName: "",
    industry: null,
    whatYouDo: "",
    customers: null,
    region: null,
    teamSize: null,
    leadsPerMonth: null,
    hoursLostPerWeek: null,
    tools: [],
    getCustomers: [],
    painPoints: [],
    outcomes: [],
    helpsTeam: true,
  });

  const profile: Profile = useMemo(() => {
    const hasCRM = draft.tools.some((t) =>
      ["litify", "filevine", "casepeer", "cloudlex", "neos", "clio"].includes(t)
    );
    return {
      ...DEFAULT_PROFILE,
      businessName: draft.businessName || "Your Firm",
      industry: draft.industry ?? "personal_injury",
      whatYouDo: draft.whatYouDo || DEFAULT_PROFILE.whatYouDo,
      customers: draft.customers ?? "b2c",
      region: draft.region ?? "us",
      teamSize: draft.teamSize ?? 10,
      leadsPerMonth: draft.leadsPerMonth ?? 400,
      hoursLostPerWeek: draft.hoursLostPerWeek ?? 25,
      tools: draft.tools.filter((t) => t !== "none"),
      getCustomers: draft.getCustomers,
      painPoints: draft.painPoints,
      outcomes: draft.outcomes,
      helpsTeam: draft.helpsTeam,
      hasCRM,
      createdAt: Date.now(),
    };
  }, [draft]);

  const rec = useMemo(() => recommend(profile), [profile]);

  const canAdvance = () => {
    switch (step) {
      case 0:
        return draft.businessName.trim().length > 1;
      case 1:
        return !!draft.industry;
      case 2:
        return draft.whatYouDo.trim().length > 8;
      case 3:
        return !!draft.customers;
      case 4:
        return !!draft.region;
      case 5:
        return draft.teamSize !== null;
      case 6:
        return draft.leadsPerMonth !== null;
      case 7:
        return draft.hoursLostPerWeek !== null;
      case 8:
        return draft.getCustomers.length > 0;
      case 9:
        return draft.tools.length > 0;
      case 10:
        return draft.painPoints.length > 0;
      case 11:
        return draft.outcomes.length > 0;
      default:
        return true;
    }
  };

  const toggle = (
    key: "tools" | "painPoints" | "outcomes" | "getCustomers",
    id: string
  ) => {
    setDraft((d) => {
      const arr = d[key];
      return {
        ...d,
        [key]: arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id],
      };
    });
  };

  const next = () => {
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
    } else {
      setDraft((d) => ({ ...d, helpsTeam: true }));
      setAnalyzing(true);
      setTimeout(() => {
        setAnalyzing(false);
        setDone(true);
      }, 2800);
    }
  };

  const deploy = (
    selectedAgents: AgentId[],
    selectedCatalogIds: string[],
    agentModels: Profile["agentModels"],
    agentConfigs: Profile["agentConfigs"]
  ) => {
    saveProfile({
      ...profile,
      selectedAgents,
      selectedCatalogIds,
      agentModels,
      agentConfigs,
      helpsTeam: true,
    });
    router.push("/dashboard");
  };

  return (
    <>
      <Background />
      <div className="relative min-h-screen">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-6">
          <a href="/">
            <Logo />
          </a>
          <a href="/dashboard" className="text-sm text-white/50 hover:text-white">
            Skip →
          </a>
        </div>

        <div className="mx-auto max-w-3xl px-4 pb-20">
          {!analyzing && !done && (
            <>
              <div className="mb-10">
                <div className="mb-3 flex items-center justify-between text-xs text-white/50">
                  <span className="font-mono uppercase tracking-widest">
                    Step {step + 1} of {TOTAL_STEPS}
                  </span>
                  <span>{Math.round(((step + 1) / TOTAL_STEPS) * 100)}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-aurora-cyan"
                    animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
                    transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step === 0 && (
                    <Step
                      title="What’s your firm called?"
                      subtitle="We’ll put this name on your AI Workers and dashboard."
                    >
                      <input
                        autoFocus
                        value={draft.businessName}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, businessName: e.target.value }))
                        }
                        onKeyDown={(e) => e.key === "Enter" && canAdvance() && next()}
                        placeholder="e.g. Summit Injury Law"
                        className="w-full rounded-2xl border border-white/12 bg-white/5 px-5 py-4 text-lg text-white placeholder-white/30 outline-none transition-colors focus:border-brand-400"
                      />
                    </Step>
                  )}

                  {step === 1 && (
                    <Step
                      title="What’s your primary practice?"
                      subtitle="Personal injury is the focus — pick the closest case mix."
                    >
                      <div className="max-h-[50vh] space-y-2 overflow-y-auto pr-1">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {ALL_INDUSTRIES.map((id) => (
                            <SelectCard
                              key={id}
                              active={draft.industry === id}
                              onClick={() =>
                                setDraft((d) => ({ ...d, industry: id }))
                              }
                              className="min-h-[72px] items-start p-4 text-left"
                            >
                              <span className="text-sm font-semibold text-white">
                                {INDUSTRY_LABELS[id]}
                              </span>
                              <span className="mt-1 text-xs text-white/45">
                                {INDUSTRY_BLURBS[id]}
                              </span>
                            </SelectCard>
                          ))}
                        </div>
                      </div>
                    </Step>
                  )}

                  {step === 2 && (
                    <Step
                      title="In one sentence, what does the firm do?"
                      subtitle="Example: We represent injury victims in auto, premises, and workplace cases."
                    >
                      <textarea
                        autoFocus
                        rows={3}
                        value={draft.whatYouDo}
                        onChange={(e) =>
                          setDraft((d) => ({ ...d, whatYouDo: e.target.value }))
                        }
                        placeholder="We represent…"
                        className="w-full resize-none rounded-2xl border border-white/12 bg-white/5 px-5 py-4 text-lg text-white placeholder-white/30 outline-none transition-colors focus:border-brand-400"
                      />
                    </Step>
                  )}

                  {step === 3 && (
                    <Step
                      title="Who are your clients?"
                      subtitle="Most PI firms primarily serve injured individuals."
                    >
                      <div className="grid gap-3">
                        {customerTypes.map((c) => (
                          <SelectCard
                            key={c.id}
                            active={draft.customers === c.id}
                            onClick={() =>
                              setDraft((d) => ({ ...d, customers: c.id }))
                            }
                            className="min-h-[80px] flex-row items-center gap-4 p-5 text-left"
                          >
                            <div>
                              <div className="text-base font-semibold">{c.label}</div>
                              <div className="mt-1 text-xs text-white/45">{c.hint}</div>
                            </div>
                          </SelectCard>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 4 && (
                    <Step
                      title="Where is the firm based?"
                      subtitle="ARSIS Law is built for US PI firms — pick your region for salary-based ROI."
                    >
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {REGIONS.map((r) => (
                          <SelectCard
                            key={r.id}
                            active={draft.region === r.id}
                            onClick={() =>
                              setDraft((d) => ({ ...d, region: r.id }))
                            }
                          >
                            <span className="text-base font-semibold">{r.label}</span>
                          </SelectCard>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 5 && (
                    <Step
                      title="How many attorneys?"
                      subtitle="Rough headcount — used to recommend Solo, Growth, or Scale."
                    >
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {teamSizes.map((t) => (
                          <SelectCard
                            key={t.value}
                            active={draft.teamSize === t.value}
                            onClick={() =>
                              setDraft((d) => ({ ...d, teamSize: t.value }))
                            }
                          >
                            <span className="text-base font-semibold">{t.label}</span>
                            <span className="mt-1 text-xs text-white/45">{t.hint}</span>
                          </SelectCard>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 6 && (
                    <Step
                      title="How many intake calls / month?"
                      subtitle="Phone + web + chat — a rough guess is perfect."
                    >
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {leadRanges.map((t) => (
                          <SelectCard
                            key={t.value}
                            active={draft.leadsPerMonth === t.value}
                            onClick={() =>
                              setDraft((d) => ({ ...d, leadsPerMonth: t.value }))
                            }
                          >
                            <span className="text-base font-semibold">{t.label}</span>
                          </SelectCard>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 7 && (
                    <Step
                      title="How many hours a week disappear into admin?"
                      subtitle="Medical records, status updates, adjuster chase, intake overflow…"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        {hoursLost.map((t) => (
                          <SelectCard
                            key={t.value}
                            active={draft.hoursLostPerWeek === t.value}
                            onClick={() =>
                              setDraft((d) => ({
                                ...d,
                                hoursLostPerWeek: t.value,
                              }))
                            }
                            className="min-h-[88px]"
                          >
                            <span className="text-base font-semibold">{t.label}</span>
                            <span className="mt-1 text-xs text-aurora-cyan">{t.hint}</span>
                          </SelectCard>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 8 && (
                    <Step
                      title="How do people find you today?"
                      subtitle="Select all that apply."
                    >
                      <div className="flex flex-wrap gap-2.5">
                        {getCustomerOptions.map((t) => (
                          <Chip
                            key={t.id}
                            active={draft.getCustomers.includes(t.id)}
                            onClick={() => toggle("getCustomers", t.id)}
                          >
                            {t.label}
                          </Chip>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 9 && (
                    <Step
                      title="What tools do you already use?"
                      subtitle="We’ll connect later in one click — or you can use ours."
                    >
                      <div className="flex flex-wrap gap-2.5">
                        {toolOptions.map((t) => (
                          <Chip
                            key={t.id}
                            active={draft.tools.includes(t.id)}
                            onClick={() => toggle("tools", t.id)}
                          >
                            {t.label}
                          </Chip>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 10 && (
                    <Step
                      title="What’s hard right now?"
                      subtitle="Pick everything that steals time or money."
                    >
                      <div className="flex flex-wrap gap-2.5">
                        {painOptions.map((t) => (
                          <Chip
                            key={t.id}
                            active={draft.painPoints.includes(t.id)}
                            onClick={() => toggle("painPoints", t.id)}
                          >
                            {t.label}
                          </Chip>
                        ))}
                      </div>
                    </Step>
                  )}

                  {step === 11 && (
                    <Step
                      title="What do you want most?"
                      subtitle="We’ll build AI Workers around this. Reminder: we help your team — we never replace them."
                    >
                      <div className="flex flex-wrap gap-2.5">
                        {outcomeOptions.map((t) => (
                          <Chip
                            key={t.id}
                            active={draft.outcomes.includes(t.id)}
                            onClick={() => toggle("outcomes", t.id)}
                          >
                            {t.label}
                          </Chip>
                        ))}
                      </div>
                      <div className="mt-8 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.07] p-5">
                        <p className="text-sm leading-relaxed text-white/80">
                          <span className="font-semibold text-emerald-200">
                            Important:
                          </span>{" "}
                          ARSIS clears busywork so your people can do meaningful
                          work. Your jobs stay. The pile leaves.
                        </p>
                      </div>
                    </Step>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-between">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className={`text-sm text-white/50 transition-colors hover:text-white ${
                    step === 0 ? "pointer-events-none opacity-0" : ""
                  }`}
                >
                  ← Back
                </button>
                <button
                  onClick={next}
                  disabled={!canAdvance()}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-6 py-3 font-semibold text-ink-950 transition-all hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                >
                  {step === TOTAL_STEPS - 1
                    ? "Show my savings"
                    : "Continue"}
                  <span>→</span>
                </button>
              </div>
            </>
          )}

          {analyzing && <Analyzing name={profile.businessName} />}

          {done && <Result rec={rec} profile={profile} onDeploy={deploy} />}
        </div>
      </div>
    </>
  );
}

function Step({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-white/55">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

function SelectCard({
  active,
  onClick,
  children,
  className = "",
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex min-h-[92px] flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all ${
        active
          ? "border-brand-400/60 bg-brand-600/15 text-white"
          : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25"
      } ${className}`}
    >
      {children}
    </button>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-2.5 text-sm transition-all ${
        active
          ? "border-brand-400/60 bg-brand-600/20 text-white"
          : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25"
      }`}
    >
      {children}
    </button>
  );
}

function Analyzing({ name }: { name: string }) {
  const lines = [
    "Reading your answers…",
    "Matching AI Workers to your PI firm…",
    "Counting hours and money you’ll get back…",
    "Making sure your team stays in charge…",
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex min-h-[50vh] flex-col items-center justify-center text-center"
    >
      <div className="relative mb-8 h-20 w-20">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-aurora-cyan" />
        <div className="absolute inset-2 animate-spin rounded-full border-2 border-transparent border-t-brand-400 [animation-duration:1.4s]" />
      </div>
      <h2 className="font-display text-2xl font-bold text-white">
        Building your ARSIS Law stack for {name}
      </h2>
      <p className="mt-2 max-w-md text-sm text-white/50">
        Saving time. Saving money. Keeping your people.
      </p>
      <div className="mt-6 space-y-2">
        {lines.map((l, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.5 }}
            className="flex items-center justify-center gap-2 text-sm text-white/60"
          >
            <span className="text-aurora-cyan">✓</span> {l}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Result({
  rec,
  profile,
  onDeploy,
}: {
  rec: ReturnType<typeof recommend>;
  profile: Profile;
  onDeploy: (
    selected: AgentId[],
    catalogIds: string[],
    agentModels: Profile["agentModels"],
    agentConfigs: Profile["agentConfigs"]
  ) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set([...rec.recommendedIds, ...rec.recommendedCatalogIds])
  );
  const [editing, setEditing] = useState<AgentId | null>(null);
  const [models, setModels] = useState<Profile["agentModels"]>(() => {
    const init: Profile["agentModels"] = {};
    for (const a of rec.agents) init[a.id] = a.modelId;
    return init;
  });
  const [configs, setConfigs] = useState<Profile["agentConfigs"]>(() => {
    const init: Profile["agentConfigs"] = {};
    for (const a of rec.agents) {
      init[a.id] = fullAgentConfig(agentById(a.id));
    }
    return init;
  });
  const [showOptional, setShowOptional] = useState(false);

  const toggle = (id: string) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const totals = sumSavings(rec.agents, selected, rec.catalogHelpers);
  const estimate = estimateMonthly(totals.count, profile.teamSize);
  const fmt = (n: number) => `${rec.currency}${n.toLocaleString()}`;

  const recommended = rec.agents.filter((a) => a.recommended);
  const optional = rec.agents.filter((a) => !a.recommended);
  const visible = showOptional ? rec.agents : recommended;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-medium text-emerald-200">
          About {rec.totalRecommended} workers for a {profile.teamSize}-attorney firm ·{" "}
          {rec.regionLabel}
        </span>
        <h1 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
          {rec.headline}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-white/60">{rec.summary}</p>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-3">
        <div className="text-center sm:text-left">
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/35">
            Your team
          </div>
          <div className="font-display text-2xl font-bold text-white">
            {profile.teamSize}
          </div>
          <div className="text-xs text-white/45">people</div>
        </div>
        <div className="text-center sm:text-left">
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/35">
            Suggested
          </div>
          <div className="font-display text-2xl font-bold text-aurora-cyan">
            {rec.totalRecommended}
          </div>
          <div className="text-xs text-white/45">enough — not an army</div>
        </div>
        <div className="text-center sm:text-left">
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/35">
            Selected
          </div>
          <div className="font-display text-2xl font-bold text-white">
            {totals.count}
          </div>
          <div className="text-xs text-white/45">all editable below</div>
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-white/50">
            Your AI Workers
          </h2>
          <span className="text-xs text-white/45">
            Tap a card to turn on/off · Edit to change AI & tools
          </span>
        </div>
        <div className="grid gap-3">
          {visible.map((a, i) => {
            const agent = agentById(a.id);
            const on = selected.has(a.id);
            const modelId = models[a.id] ?? agent.defaultModelId;
            const model = getModel(modelId);
            const cfg = configs[a.id] ?? fullAgentConfig(agent);
            const isEditing = editing === a.id;

            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 + i * 0.03 }}
                className={`rounded-2xl border transition-all ${
                  on
                    ? "border-brand-400/50 bg-brand-600/10"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="flex items-start gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => toggle(a.id)}
                    className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-ink-950"
                    style={{ backgroundColor: agent.color }}
                    aria-label={`Toggle ${agent.name}`}
                  >
                    {agent.name.slice(0, 2)}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="font-display font-semibold text-white">
                        {agent.name}
                      </h3>
                      {a.recommended && (
                        <span className="rounded-full bg-aurora-cyan/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-aurora-cyan">
                          suggested
                        </span>
                      )}
                      <span className="text-xs text-white/40">· {agent.role}</span>
                    </div>

                    <p className="mt-2 text-sm text-white/80">
                      <span className="font-semibold text-white/50">Does: </span>
                      {agent.does}
                    </p>
                    <p className="mt-1.5 text-sm text-white/70">
                      <span className="font-semibold text-white/50">Uses: </span>
                      <span className="text-aurora-cyan">{model.name}</span>
                      <span className="text-white/35"> · </span>
                      {(cfg.tools.length ? cfg.tools : agent.defaultTools).join(
                        " · "
                      )}
                    </p>
                    <p className="mt-1 text-xs text-emerald-300/75">
                      Helps humans: {agent.helpsHumans}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                      <span className="text-aurora-cyan">{a.matchScore}% match</span>
                      <span className="text-white/40">·</span>
                      <span className="text-white/55">{a.hoursPerWeek} hrs/wk</span>
                      <span className="text-white/40">·</span>
                      <span className="text-emerald-300">{fmt(a.annualSaving)}/yr</span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <button
                      type="button"
                      onClick={() => toggle(a.id)}
                      className={`flex h-6 w-6 items-center justify-center rounded-md border text-[10px] ${
                        on
                          ? "border-transparent bg-gradient-to-br from-brand-500 to-aurora-cyan text-ink-950"
                          : "border-white/20 text-transparent"
                      }`}
                    >
                      ✓
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(isEditing ? null : a.id)}
                      className="rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white/70 hover:bg-white/5 hover:text-white"
                    >
                      {isEditing ? "Close" : "Edit"}
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="space-y-4 border-t border-white/10 px-4 py-4">
                    <div>
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/45">
                        AI model
                      </div>
                      <div className="grid max-h-48 gap-1.5 overflow-y-auto sm:grid-cols-2">
                        {MODEL_CATALOG.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() =>
                              setModels((prev) => ({ ...prev, [a.id]: m.id }))
                            }
                            className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                              modelId === m.id
                                ? "border-aurora-cyan/50 bg-aurora-cyan/10 text-white"
                                : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25"
                            }`}
                          >
                            <div className="font-medium text-white/90">{m.name}</div>
                            <div className="text-[10px] text-white/40">
                              {m.provider} · {m.blurb}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/45">
                        Tools it can use
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {Array.from(
                          new Set([
                            ...agent.defaultTools,
                            "Gmail",
                            "Google Calendar",
                            "Google Search",
                            "Google Sheets",
                            "Slack",
                            "LinkedIn",
                            "CRM",
                            "WhatsApp",
                            "Phone",
                            "Zoom / Meet",
                          ])
                        ).map((tool) => {
                          const active = cfg.tools.includes(tool);
                          return (
                            <button
                              key={tool}
                              type="button"
                              onClick={() => {
                                const tools = active
                                  ? cfg.tools.filter((t) => t !== tool)
                                  : [...cfg.tools, tool];
                                setConfigs((prev) => ({
                                  ...prev,
                                  [a.id]: { ...cfg, tools },
                                }));
                              }}
                              className={`rounded-lg border px-2.5 py-1 text-[11px] ${
                                active
                                  ? "border-brand-400/40 bg-brand-600/15 text-white"
                                  : "border-white/10 text-white/45 hover:border-white/25"
                              }`}
                            >
                              {tool}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <div>
                        <div className="mb-1.5 text-[11px] text-white/45">Tone</div>
                        <div className="flex gap-1.5">
                          {(["formal", "casual"] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() =>
                                setConfigs((prev) => ({
                                  ...prev,
                                  [a.id]: { ...cfg, tone: t },
                                }))
                              }
                              className={`rounded-lg px-3 py-1 text-xs capitalize ${
                                cfg.tone === t
                                  ? "bg-gradient-to-r from-brand-500 to-aurora-cyan text-ink-950"
                                  : "border border-white/10 text-white/55"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="min-w-[140px] flex-1">
                        <div className="mb-1.5 flex justify-between text-[11px] text-white/45">
                          <span>Daily limit</span>
                          <span>{cfg.dailyLimit}</span>
                        </div>
                        <input
                          type="range"
                          min={20}
                          max={500}
                          step={10}
                          value={cfg.dailyLimit}
                          onChange={(e) =>
                            setConfigs((prev) => ({
                              ...prev,
                              [a.id]: {
                                ...cfg,
                                dailyLimit: Number(e.target.value),
                              },
                            }))
                          }
                          className="w-full accent-aurora-cyan"
                        />
                      </div>
                      <label className="flex items-center gap-2 text-xs text-white/60">
                        <input
                          type="checkbox"
                          checked={cfg.autoHandoff}
                          onChange={() =>
                            setConfigs((prev) => ({
                              ...prev,
                              [a.id]: {
                                ...cfg,
                                autoHandoff: !cfg.autoHandoff,
                              },
                            }))
                          }
                          className="accent-aurora-cyan"
                        />
                        Hand hard stuff to humans
                      </label>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {optional.length > 0 && (
          <button
            type="button"
            onClick={() => setShowOptional((v) => !v)}
            className="mt-3 text-sm text-white/50 underline-offset-2 hover:text-white hover:underline"
          >
            {showOptional
              ? "Hide optional workers"
              : `Show ${optional.length} optional worker${optional.length === 1 ? "" : "s"}`}
          </button>
        )}
      </div>

      {rec.catalogHelpers.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-white/50">
            Extra specialists
          </h2>
          <p className="mt-1 text-xs text-white/45">
            Only for larger teams — still editable after you turn them on.
          </p>
          <div className="mt-3 max-h-56 space-y-1.5 overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.02] p-2">
            {rec.catalogHelpers.map((h) => {
              const on = selected.has(h.id);
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => toggle(h.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left ${
                    on
                      ? "border-brand-400/40 bg-brand-600/10"
                      : "border-transparent hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[10px] ${
                      on
                        ? "border-transparent bg-gradient-to-br from-brand-500 to-aurora-cyan text-ink-950"
                        : "border-white/20 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-white">
                      {h.name}
                    </div>
                    <div className="truncate text-xs text-white/45">{h.reason}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-brand-400/25 bg-gradient-to-br from-brand-600/15 to-transparent p-5">
        <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-200">
          With {totals.count} worker{totals.count === 1 ? "" : "s"}
          <span className="text-white/40">· {rec.regionLabel}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          <SavingStat k={`${totals.hoursPerWeek}`} unit="hrs / week" v="Time back" />
          <SavingStat k={fmt(totals.annualSaving)} v="Money saved / year" highlight />
          <SavingStat
            k={`${totals.equivalentHires}`}
            unit="people-worth of output"
            v="Without hiring"
          />
          <SavingStat
            k={`${rec.currency}${estimate.total.toLocaleString()}`}
            unit={`/ mo · ${estimate.plan}`}
            v="Your plan"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <button
          onClick={() => {
            const agents = Array.from(selected).filter((id): id is AgentId =>
              rec.agents.some((a) => a.id === id)
            );
            const catalog = Array.from(selected).filter((id) =>
              rec.catalogHelpers.some((h) => h.id === id)
            );
            const savedModels: Profile["agentModels"] = {};
            const savedConfigs: Profile["agentConfigs"] = {};
            for (const id of agents) {
              if (models[id]) savedModels[id] = models[id];
              if (configs[id]) savedConfigs[id] = configs[id];
            }
            onDeploy(agents, catalog, savedModels, savedConfigs);
          }}
          disabled={totals.count === 0}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-8 py-4 text-lg font-semibold text-ink-950 transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 glow-brand sm:w-auto"
        >
          Deploy {totals.count} worker{totals.count === 1 ? "" : "s"} & open dashboard
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
        <p className="text-xs text-white/40">
          You can keep editing models & tools anytime in the dashboard.
        </p>
      </div>
    </motion.div>
  );
}

function SavingStat({
  k,
  unit,
  v,
  highlight,
}: {
  k: string;
  unit?: string;
  v: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 text-center ${
        highlight
          ? "border-brand-400/40 bg-brand-600/15"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div className="font-display text-2xl font-bold text-gradient-brand">{k}</div>
      {unit && <div className="text-[11px] text-white/45">{unit}</div>}
      <div className="mt-1 text-xs text-white/55">{v}</div>
    </div>
  );
}
