"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import { useToast } from "@/components/dashboard/Toast";
import { PageHeader, Card, FadeIn } from "@/components/dashboard/ui";
import { INDUSTRY_LABELS, clearProfile } from "@/lib/profile";
import { getRegion } from "@/lib/regions";
import { recommend, estimateMonthly } from "@/lib/recommend";
import { fmtMoney } from "@/lib/format";

const TEAM = [
  { name: "You", role: "Managing Partner", initials: "YO", color: "#41e0ff" },
  { name: "Alex Rivera", role: "Intake Lead", initials: "AR", color: "#867dff" },
  { name: "Sam Chen", role: "Case Manager", initials: "SC", color: "#a6ff4d" },
];

export default function SettingsPage() {
  const { profile, loaded } = useProfile();
  const { toast } = useToast();
  const router = useRouter();

  const rec = useMemo(() => recommend(profile), [profile]);
  const region = getRegion(profile.region);
  const selectedCount =
    (profile.selectedAgents?.length
      ? profile.selectedAgents.length
      : rec.recommendedIds.length) +
    (profile.selectedCatalogIds?.length ?? 0);
  const estimate = estimateMonthly(selectedCount, profile.teamSize);

  const [prefs, setPrefs] = useState({ email: true, slack: true, digest: true });

  if (!loaded) return <div className="h-screen" />;

  const nextInvoice = new Date();
  nextInvoice.setMonth(nextInvoice.getMonth() + 1);

  const profileRows = [
    { k: "Firm", v: profile.businessName },
    { k: "Practice", v: INDUSTRY_LABELS[profile.industry] },
    { k: "Region", v: `${region.flag} ${region.label}` },
    { k: "Attorneys", v: `${profile.teamSize}` },
    { k: "Intake / month", v: profile.leadsPerMonth.toLocaleString() },
    { k: "Active workers", v: `${selectedCount} deployed` },
  ];

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage your workspace, plan, team and preferences."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Business profile */}
        <FadeIn delay={0}>
          <Card className="h-full">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display font-semibold text-white">Firm profile</h3>
              <Link href="/onboarding" className="text-xs text-aurora-cyan hover:underline">
                Reconfigure →
              </Link>
            </div>
            <div className="divide-y divide-white/6">
              {profileRows.map((r) => (
                <div key={r.k} className="flex items-center justify-between py-2.5">
                  <span className="text-sm text-white/50">{r.k}</span>
                  <span className="text-sm font-medium text-white">{r.v}</span>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>

        {/* Plan & billing */}
        <FadeIn delay={1}>
          <Card className="h-full border-brand-400/20 bg-gradient-to-br from-brand-600/12 to-transparent">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display font-semibold text-white">
                Billing · {estimate.plan} plan
              </h3>
              <span className="rounded-full bg-brand-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-brand-200">
                Firm subscription
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-display text-4xl font-bold text-gradient-brand">
                {fmtMoney(region.currency, estimate.total)}
              </span>
              <span className="pb-1 text-sm text-white/45">/ month</span>
            </div>
            <p className="mt-1 text-sm text-white/55">
              Setup {fmtMoney(region.currency, estimate.setup)} one-time · 30-day
              performance guarantee
            </p>

            <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white/50">Next invoice</span>
                <span className="text-white">{nextInvoice.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-white/50">Payment method</span>
                <span className="text-white">•••• 4242</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => toast({ title: "Billing portal", desc: "Opening your secure billing portal…" })}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Manage billing
              </button>
              <Link
                href="/dashboard/roi"
                className="flex-1 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan py-2.5 text-center text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02]"
              >
                View ROI
              </Link>
            </div>
          </Card>
        </FadeIn>

        {/* Team */}
        <FadeIn delay={2}>
          <Card className="h-full">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display font-semibold text-white">Team members</h3>
              <button
                onClick={() => toast({ title: "Invite sent", desc: "Add teammates to your ARSIS workspace." })}
                className="text-xs text-aurora-cyan hover:underline"
              >
                + Invite
              </button>
            </div>
            <div className="space-y-2.5">
              {TEAM.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] p-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-lg font-display text-xs font-bold text-ink-950"
                    style={{ backgroundColor: m.color }}
                  >
                    {m.initials}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">{m.name}</div>
                    <div className="text-xs text-white/45">{m.role}</div>
                  </div>
                  {m.role === "Owner" && (
                    <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] text-white/60">You</span>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>

        {/* Notification preferences */}
        <FadeIn delay={3}>
          <Card className="h-full">
            <h3 className="mb-4 font-display font-semibold text-white">Notifications</h3>
            <div className="space-y-1">
              <PrefRow label="Email summaries" desc="Daily digest of agent activity" on={prefs.email} onToggle={() => setPrefs((p) => ({ ...p, email: !p.email }))} />
              <PrefRow label="Slack alerts" desc="Real-time nudges in your channels" on={prefs.slack} onToggle={() => setPrefs((p) => ({ ...p, slack: !p.slack }))} />
              <PrefRow label="Weekly Second Brain digest" desc="Growth insights every Monday" on={prefs.digest} onToggle={() => setPrefs((p) => ({ ...p, digest: !p.digest }))} />
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Data & privacy */}
      <FadeIn delay={4}>
        <Card className="mt-4 border-rose-400/15">
          <h3 className="font-display font-semibold text-white">Data & privacy</h3>
          <p className="mt-1 text-sm text-white/50">
            Your workspace data is stored locally in this demo. Export or reset it anytime.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => toast({ title: "Export started", desc: "We'll email you a copy of your data." })}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Export my data
            </button>
            <button
              onClick={() => {
                clearProfile();
                toast({ title: "Workspace reset", desc: "Let's rebuild your AI workforce.", kind: "info" });
                setTimeout(() => router.push("/onboarding"), 700);
              }}
              className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-sm font-medium text-rose-200 transition-colors hover:bg-rose-500/20"
            >
              Reset workspace
            </button>
          </div>
        </Card>
      </FadeIn>
    </>
  );
}

function PrefRow({
  label,
  desc,
  on,
  onToggle,
}: {
  label: string;
  desc: string;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl px-1 py-2.5">
      <div>
        <div className="text-sm font-medium text-white">{label}</div>
        <div className="text-xs text-white/45">{desc}</div>
      </div>
      <button
        onClick={onToggle}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          on ? "bg-gradient-to-r from-brand-500 to-aurora-cyan" : "bg-white/10"
        }`}
        aria-label={`Toggle ${label}`}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`absolute top-1 h-5 w-5 rounded-full bg-white ${on ? "left-6" : "left-1"}`}
        />
      </button>
    </div>
  );
}
