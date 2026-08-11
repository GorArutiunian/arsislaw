"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import {
  PageHeader,
  Card,
  Sparkline,
  Delta,
  FadeIn,
} from "@/components/dashboard/ui";
import { buildSnapshot, buildActivity, type ActivityItem } from "@/lib/business";
import { dailyInsights } from "@/lib/brain";
import { recommend } from "@/lib/recommend";
import { agentById } from "@/lib/agents";

const sparkColors = ["#41e0ff", "#a6ff4d", "#867dff", "#ff5ce1"];

export default function OverviewPage() {
  const { profile, loaded } = useProfile();
  const snapshot = useMemo(() => buildSnapshot(profile), [profile]);
  const insights = useMemo(() => dailyInsights(profile), [profile]);
  const rec = useMemo(() => recommend(profile), [profile]);
  const activeAgentIds = useMemo(
    () =>
      profile.selectedAgents?.length ? profile.selectedAgents : rec.recommendedIds,
    [profile.selectedAgents, rec.recommendedIds]
  );
  const baseActivity = useMemo(() => buildActivity(), []);
  const [feed, setFeed] = useState<ActivityItem[]>(baseActivity);

  // Live-feeling activity feed
  useEffect(() => {
    const extras: ActivityItem[] = [
      { agent: "Intake", color: "#41e0ff", text: "New web intake qualified · EN · booked consult", time: "just now" },
      { agent: "Follow-up", color: "#867dff", text: "Re-requested MRI records from 2 providers", time: "just now" },
      { agent: "Comms", color: "#ff5ce1", text: "Answered settle timeline question · escalated", time: "just now" },
      { agent: "Marketing", color: "#ffb347", text: "Mapped ad spend → 1 signed retainer", time: "just now" },
      { agent: "Exec", color: "#a6ff4d", text: "Partner briefing · SOL risk on 1 matter", time: "just now" },
    ];
    let i = 0;
    const t = setInterval(() => {
      setFeed((f) => [extras[i % extras.length], ...f].slice(0, 8));
      i++;
    }, 4200);
    return () => clearInterval(t);
  }, []);

  if (!loaded) return <div className="h-screen" />;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
      <PageHeader
        title={`${greeting} — here's ${profile.businessName}`}
        subtitle="Your AI Workers have been busy. Everything below is live for the firm."
        action={
          <Link
            href="/dashboard/second-brain"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-4 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M12 2l1.9 5.6L19.5 9l-5.6 1.9L12 16.5l-1.9-5.6L4.5 9l5.6-1.4L12 2z" />
            </svg>
            Ask Second Brain
          </Link>
        }
      />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {snapshot.metrics.map((m, i) => (
          <FadeIn key={m.label} delay={i}>
            <Card>
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/55">{m.label}</span>
                <Delta value={m.delta} />
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-white">
                {m.value}
              </div>
              <div className="mt-3">
                <Sparkline data={m.spark} color={sparkColors[i % sparkColors.length]} />
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>

      {/* Middle grid */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {/* Pipeline + revenue */}
        <FadeIn delay={4}>
          <Card className="h-full">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display font-semibold text-white">Sales pipeline</h3>
              <Link href="/dashboard/crm" className="text-xs text-aurora-cyan hover:underline">
                Open CRM →
              </Link>
            </div>
            <div className="space-y-3">
              {snapshot.pipeline.map((p, i) => {
                const max = Math.max(...snapshot.pipeline.map((x) => x.count));
                return (
                  <div key={p.stage} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-sm text-white/60">{p.stage}</span>
                    <div className="h-7 flex-1 overflow-hidden rounded-lg bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(p.count / max) * 100}%` }}
                        transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="flex h-full items-center justify-end rounded-lg bg-gradient-to-r from-brand-600 to-aurora-cyan pr-2"
                      >
                        <span className="text-xs font-semibold text-ink-950">{p.count}</span>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 border-t border-white/8 pt-5">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="text-sm font-medium text-white/70">Revenue trend</h4>
                <span className="text-xs text-emerald-300">↑ trending up</span>
              </div>
              <div className="flex h-24 items-end gap-2">
                {snapshot.revenueSeries.map((r, i) => {
                  const max = Math.max(...snapshot.revenueSeries.map((x) => x.value));
                  return (
                    <div key={r.month} className="flex flex-1 flex-col items-center gap-1.5">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(r.value / max) * 80}px` }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.07 }}
                        className="w-full rounded-t-md bg-gradient-to-t from-brand-600/70 to-aurora-cyan"
                      />
                      <span className="text-[10px] text-white/40">{r.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </FadeIn>

        {/* Second Brain insight of the day */}
        <FadeIn delay={5}>
          <Card className="h-full border-brand-400/20 bg-gradient-to-br from-brand-600/12 to-transparent">
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-aurora-cyan">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink-950" fill="currentColor">
                  <path d="M12 2l1.9 5.6L19.5 9l-5.6 1.9L12 16.5l-1.9-5.6L4.5 9l5.6-1.4L12 2z" />
                </svg>
              </span>
              <h3 className="font-display font-semibold text-white">Today from your Second Brain</h3>
            </div>
            <div className="space-y-3">
              {insights.map((f) => (
                <div key={f.label} className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        f.severity === "good"
                          ? "bg-emerald-400"
                          : f.severity === "warn"
                          ? "bg-amber-400"
                          : "bg-rose-400"
                      }`}
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      {f.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-white/70">{f.detail}</p>
                </div>
              ))}
            </div>
            <Link
              href="/dashboard/second-brain"
              className="mt-4 block rounded-xl border border-white/10 bg-white/5 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Ask a question →
            </Link>
          </Card>
        </FadeIn>
      </div>

      {/* Bottom grid: agents + activity */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <FadeIn delay={6}>
          <Card className="h-full">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display font-semibold text-white">Your active agents</h3>
              <Link href="/dashboard/agents" className="text-xs text-aurora-cyan hover:underline">
                Manage →
              </Link>
            </div>
            <div className="space-y-2.5">
              {activeAgentIds.map((id) => {
                const agent = agentById(id);
                return (
                  <div key={id} className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] p-3">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold text-ink-950"
                      style={{ backgroundColor: agent.color }}
                    >
                      {agent.name.slice(0, 2)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-white">{agent.name}</div>
                      <div className="truncate text-xs text-white/45">{agent.role}</div>
                    </div>
                    <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      live
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={7}>
          <Card className="h-full">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display font-semibold text-white">Live activity</h3>
              <span className="flex items-center gap-1.5 text-xs text-white/45">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-aurora-cyan" />
                real-time
              </span>
            </div>
            <div className="space-y-1">
              <AnimatePresence initial={false}>
                {feed.map((a, i) => (
                  <motion.div
                    key={`${a.text}-${i}`}
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3 rounded-lg px-2 py-2"
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-ink-950"
                      style={{ backgroundColor: a.color }}
                    >
                      {a.agent.slice(0, 2)}
                    </span>
                    <span className="flex-1 text-sm text-white/70">{a.text}</span>
                    <span className="shrink-0 text-xs text-white/35">{a.time}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}
