"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import { PageHeader, Card, Sparkline, Delta, FadeIn, AgentAvatar } from "@/components/dashboard/ui";
import { buildSnapshot } from "@/lib/business";
import { recommend } from "@/lib/recommend";
import { fmtNumber } from "@/lib/format";
import type { AgentId } from "@/lib/agents";

export default function AnalyticsPage() {
  const { profile, loaded } = useProfile();
  const snapshot = useMemo(() => buildSnapshot(profile), [profile]);
  const rec = useMemo(() => recommend(profile), [profile]);

  const selected = useMemo(
    () =>
      new Set<AgentId>(
        profile.selectedAgents?.length ? profile.selectedAgents : rec.recommendedIds
      ),
    [profile.selectedAgents, rec.recommendedIds]
  );

  if (!loaded) return <div className="h-screen" />;

  const leaderboard = rec.agents
    .filter((a) => selected.has(a.id))
    .map((a) => ({ ...a, tasks: a.hoursPerWeek * 9 + 40 }))
    .sort((x, y) => y.tasks - x.tasks);

  const totalLeads = snapshot.channels.reduce((n, c) => n + c.leads, 0);
  const firstStage = snapshot.pipeline[0]?.count || 1;

  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle={`How ${profile.businessName} is performing across every channel and agent.`}
      />

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {snapshot.metrics.map((m, i) => (
          <FadeIn key={m.label} delay={i}>
            <Card>
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/55">{m.label}</span>
                <Delta value={m.delta} />
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-white">{m.value}</div>
              <div className="mt-3">
                <Sparkline data={m.spark} color={["#41e0ff", "#a6ff4d", "#867dff", "#ff5ce1"][i % 4]} />
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        {/* Funnel */}
        <FadeIn delay={4}>
          <Card className="h-full">
            <h3 className="font-display font-semibold text-white">Conversion funnel</h3>
            <p className="mt-1 text-sm text-white/50">From first touch to closed won.</p>
            <div className="mt-6 space-y-2.5">
              {snapshot.pipeline.map((p, i) => {
                const pct = Math.round((p.count / firstStage) * 100);
                return (
                  <div key={p.stage} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-sm text-white/60">{p.stage}</span>
                    <div className="h-9 flex-1 overflow-hidden rounded-lg bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(8, pct)}%` }}
                        transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="flex h-full items-center justify-between rounded-lg bg-gradient-to-r from-brand-600 to-aurora-cyan px-3"
                      >
                        <span className="text-xs font-semibold text-ink-950">{fmtNumber(p.count)}</span>
                      </motion.div>
                    </div>
                    <span className="w-12 shrink-0 text-right text-xs text-white/45">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </FadeIn>

        {/* Channels donut */}
        <FadeIn delay={5}>
          <Card className="h-full">
            <h3 className="font-display font-semibold text-white">Lead sources</h3>
            <p className="mt-1 text-sm text-white/50">{fmtNumber(totalLeads)} leads this month</p>
            <div className="mt-4 flex items-center gap-6">
              <Donut channels={snapshot.channels} total={totalLeads} />
              <div className="flex-1 space-y-2.5">
                {snapshot.channels.map((c) => (
                  <div key={c.name} className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="flex-1 truncate text-sm text-white/70">{c.name}</span>
                    <span className="text-sm font-medium text-white">
                      {Math.round((c.leads / totalLeads) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        {/* Revenue */}
        <FadeIn delay={6}>
          <Card className="h-full">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-white">Revenue trend</h3>
              <span className="text-xs text-emerald-300">↑ 6 months</span>
            </div>
            <div className="mt-6">
              <Sparkline data={snapshot.revenueSeries.map((r) => r.value)} color="#41e0ff" height={90} />
            </div>
            <div className="mt-3 flex justify-between">
              {snapshot.revenueSeries.map((r) => (
                <span key={r.month} className="text-[11px] text-white/40">{r.month}</span>
              ))}
            </div>
          </Card>
        </FadeIn>

        {/* Agent leaderboard */}
        <FadeIn delay={7}>
          <Card className="h-full">
            <h3 className="font-display font-semibold text-white">Agent leaderboard</h3>
            <p className="mt-1 text-sm text-white/50">Tasks completed this week.</p>
            <div className="mt-4 space-y-3">
              {leaderboard.map((a, i) => {
                const max = Math.max(...leaderboard.map((x) => x.tasks), 1);
                return (
                  <div key={a.id} className="flex items-center gap-3">
                    <span className="w-4 shrink-0 text-center text-sm font-bold text-white/40">{i + 1}</span>
                    <AgentAvatar name={a.name} color={agentHue(a.id)} size={32} />
                    <div className="w-24 shrink-0">
                      <div className="text-sm font-medium text-white">{a.name}</div>
                    </div>
                    <div className="hidden flex-1 sm:block">
                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(a.tasks / max) * 100}%` }}
                          transition={{ duration: 0.8, delay: 0.1 + i * 0.06 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: agentHue(a.id) }}
                        />
                      </div>
                    </div>
                    <span className="w-16 shrink-0 text-right text-sm font-semibold text-white">
                      {fmtNumber(a.tasks)}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}

function Donut({
  channels,
  total,
}: {
  channels: { name: string; leads: number; color: string }[];
  total: number;
}) {
  const r = 34;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 90 90" className="h-28 w-28 -rotate-90">
      {channels.map((ch) => {
        const frac = ch.leads / total;
        const dash = frac * c;
        const el = (
          <circle
            key={ch.name}
            cx="45"
            cy="45"
            r={r}
            fill="none"
            stroke={ch.color}
            strokeWidth="11"
            strokeDasharray={`${dash} ${c - dash}`}
            strokeDashoffset={-offset}
          />
        );
        offset += dash;
        return el;
      })}
      <circle cx="45" cy="45" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="11" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}

const HUES: Record<AgentId, string> = {
  intake: "#41e0ff",
  client_comms: "#ff5ce1",
  case_followup: "#867dff",
  marketing: "#ffb347",
  executive: "#a6ff4d",
};
function agentHue(id: AgentId) {
  return HUES[id];
}
