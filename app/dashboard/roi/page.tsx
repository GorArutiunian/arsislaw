"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import { useToast } from "@/components/dashboard/Toast";
import { PageHeader, Card, FadeIn, AgentAvatar } from "@/components/dashboard/ui";
import { recommend, sumSavings, estimateMonthly } from "@/lib/recommend";
import { getRegion } from "@/lib/regions";
import { fmtMoney, fmtCompact } from "@/lib/format";
import { agentById } from "@/lib/agents";

export default function RoiPage() {
  const { profile, loaded } = useProfile();
  const { toast } = useToast();

  const rec = useMemo(() => recommend(profile), [profile]);
  const region = getRegion(profile.region);
  const symbol = region.currency;

  const selected = useMemo(() => {
    const core = profile.selectedAgents?.length
      ? profile.selectedAgents
      : rec.recommendedIds;
    const catalog = profile.selectedCatalogIds?.length
      ? profile.selectedCatalogIds
      : [];
    return new Set<string>([...core, ...catalog]);
  }, [
    profile.selectedAgents,
    profile.selectedCatalogIds,
    rec.recommendedIds,
  ]);

  const selectedRecs = rec.agents.filter((a) => selected.has(a.id));
  const totals = sumSavings(rec.agents, selected, rec.catalogHelpers);
  const estimate = estimateMonthly(totals.count, profile.teamSize);
  const arsisAnnual = estimate.total * 12;
  const humanAnnual = totals.annualSaving;
  const netAnnual = Math.max(0, humanAnnual - arsisAnnual);
  const roiMultiple = arsisAnnual > 0 ? humanAnnual / arsisAnnual : 0;
  const paybackDays = Math.max(
    1,
    Math.round(arsisAnnual / (humanAnnual / 365 || 1))
  );

  // 3-year projection (net savings compound ~15%/yr as the business scales)
  const growth = [1, 1.15, 1.32];
  const yearNet = growth.map((g) => Math.round(netAnnual * g));
  const cumulative = yearNet.reduce<number[]>((acc, v, i) => {
    acc.push((acc[i - 1] ?? 0) + v);
    return acc;
  }, []);
  const threeYearTotal = cumulative[cumulative.length - 1] ?? 0;

  if (!loaded) return <div className="h-screen" />;

  const heroStats = [
    { k: fmtMoney(symbol, netAnnual), v: "Net savings / year", sub: "after ARSIS subscription" },
    { k: `${totals.hoursPerWeek}`, v: "Hours reclaimed / week", sub: `${(totals.hoursPerWeek * 52).toLocaleString()} hrs a year` },
    { k: `${totals.equivalentHires}`, v: "Full-time hires' output", sub: "without the payroll" },
    { k: `${roiMultiple.toFixed(1)}×`, v: "Return on investment", sub: `pays back in ~${paybackDays} days` },
  ];

  const maxBar = Math.max(humanAnnual, arsisAnnual, 1);

  return (
    <>
      <PageHeader
        title="ROI & Savings"
        subtitle={`PI firm impact for ${profile.businessName} — hours reclaimed and fee upside vs ${region.label} admin costs.`}
        action={
          <div className="flex gap-2">
            <button
              onClick={() => toast({ title: "Report downloading", desc: "Your ROI summary (PDF) is on its way." })}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Download report
            </button>
            <button
              onClick={() => toast({ title: "Share link copied", desc: "Send this ROI report to your team or investors." })}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-4 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              Share report
            </button>
          </div>
        }
      />

      {/* Hero stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {heroStats.map((s, i) => (
          <FadeIn key={s.v} delay={i}>
            <Card className={i === 0 ? "border-brand-400/25 bg-gradient-to-br from-brand-600/15 to-transparent" : ""}>
              <div className="font-display text-3xl font-bold text-gradient-brand">{s.k}</div>
              <div className="mt-2 text-sm font-medium text-white/80">{s.v}</div>
              <div className="mt-0.5 text-xs text-white/40">{s.sub}</div>
            </Card>
          </FadeIn>
        ))}
      </div>

      {/* Before / after */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <FadeIn delay={4}>
          <Card className="h-full">
            <h3 className="font-display font-semibold text-white">People vs. ARSIS — annual cost</h3>
            <p className="mt-1 text-sm text-white/50">
              The same output, priced for {region.label}.
            </p>

            <div className="mt-6 space-y-5">
              <CostBar
                label="Doing it with people"
                display={fmtMoney(symbol, humanAnnual)}
                pct={(humanAnnual / maxBar) * 100}
                gradient="from-rose-500/80 to-rose-400/60"
                note={`${totals.equivalentHires} hires · salaries, tools, management`}
              />
              <CostBar
                label="With ARSIS"
                display={fmtMoney(symbol, arsisAnnual)}
                pct={(arsisAnnual / maxBar) * 100}
                gradient="from-brand-600 to-aurora-cyan"
                note={`${estimate.plan} plan · $${estimate.total.toLocaleString()}/mo · $${estimate.setup.toLocaleString()} setup`}
              />
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3">
              <span className="text-sm text-white/70">You keep</span>
              <span className="font-display text-xl font-bold text-emerald-300">
                {fmtMoney(symbol, netAnnual)} <span className="text-sm font-normal text-white/50">/ year</span>
              </span>
            </div>
          </Card>
        </FadeIn>

        {/* 3-year projection */}
        <FadeIn delay={5}>
          <Card className="h-full">
            <h3 className="font-display font-semibold text-white">3-year projection</h3>
            <p className="mt-1 text-sm text-white/50">Cumulative net savings as you scale.</p>

            <div className="mt-6 flex h-40 items-end gap-4">
              {cumulative.map((c, i) => {
                const max = Math.max(...cumulative, 1);
                return (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <span className="text-xs font-semibold text-white/70">{fmtCompact(symbol, c)}</span>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(c / max) * 120}px` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full rounded-t-lg bg-gradient-to-t from-brand-600/70 to-aurora-cyan"
                    />
                    <span className="text-[11px] text-white/40">Year {i + 1}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl border border-brand-400/20 bg-gradient-to-br from-brand-600/12 to-transparent p-4 text-center">
              <div className="text-xs uppercase tracking-widest text-brand-200">Total 3-year savings</div>
              <div className="mt-1 font-display text-2xl font-bold text-gradient-brand">
                {fmtMoney(symbol, threeYearTotal)}
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Per-agent breakdown */}
      <FadeIn delay={6}>
        <Card className="mt-4">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-display font-semibold text-white">Savings by agent</h3>
            <Link href="/dashboard/agents" className="text-xs text-aurora-cyan hover:underline">
              Manage agents →
            </Link>
          </div>

          <div className="space-y-3">
            {selectedRecs.map((a, i) => {
              const maxSave = Math.max(...selectedRecs.map((x) => x.annualSaving), 1);
              const share = humanAnnual > 0 ? Math.round((a.annualSaving / humanAnnual) * 100) : 0;
              return (
                <div key={a.id} className="flex items-center gap-4 rounded-xl border border-white/6 bg-white/[0.02] p-3.5">
                  <AgentAvatar name={a.name} color={agentById(a.id).color} size={40} />
                  <div className="w-28 shrink-0">
                    <div className="text-sm font-medium text-white">{a.name}</div>
                    <div className="truncate text-xs text-white/40">{a.hoursPerWeek} hrs/wk</div>
                  </div>
                  <div className="hidden flex-1 sm:block">
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(a.annualSaving / maxSave) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.1 + i * 0.06 }}
                        className="h-full rounded-full bg-gradient-to-r from-brand-600 to-aurora-cyan"
                      />
                    </div>
                  </div>
                  <div className="w-24 shrink-0 text-right">
                    <div className="font-display text-sm font-bold text-white">{fmtMoney(symbol, a.annualSaving)}</div>
                    <div className="text-[11px] text-white/40">{share}% of total</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-4">
            <span className="text-sm text-white/60">Total workforce value</span>
            <span className="font-display text-lg font-bold text-gradient-brand">
              {fmtMoney(symbol, humanAnnual)} / year
            </span>
          </div>
        </Card>
      </FadeIn>

      <p className="mt-4 text-xs leading-relaxed text-white/35">
        Methodology: savings are estimated from each agent&apos;s weekly hours automated, priced at the
        fully-loaded {region.label} cost of an equivalent hire ({fmtMoney(symbol, region.adminAnnualCost)}/yr,
        ~{region.currency}
        {(region.adminAnnualCost / 2080).toFixed(0)}/hr). ARSIS cost is à la carte (
        {estimate.plan} plan at ${estimate.total.toLocaleString()}/mo). Figures are illustrative for demonstration.
      </p>
    </>
  );
}

function CostBar({
  label,
  display,
  pct,
  gradient,
  note,
}: {
  label: string;
  display: string;
  pct: number;
  gradient: string;
  note: string;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-sm font-medium text-white/80">{label}</span>
        <span className="font-display text-lg font-bold text-white">{display}</span>
      </div>
      <div className="h-8 overflow-hidden rounded-lg bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(6, pct)}%` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-lg bg-gradient-to-r ${gradient}`}
        />
      </div>
      <div className="mt-1.5 text-xs text-white/40">{note}</div>
    </div>
  );
}
