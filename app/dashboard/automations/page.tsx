"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import { useToast } from "@/components/dashboard/Toast";
import { PageHeader, Card, FadeIn, AgentAvatar } from "@/components/dashboard/ui";
import { buildAutomations } from "@/lib/automations";
import { agentById } from "@/lib/agents";
import { integrationById } from "@/lib/integrations";
import { fmtNumber } from "@/lib/format";
import { BrandLogo } from "@/components/BrandLogo";

export default function AutomationsPage() {
  const { profile, loaded } = useProfile();
  const { toast } = useToast();
  const automations = useMemo(() => buildAutomations(profile), [profile]);

  const [on, setOn] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const map: Record<string, boolean> = {};
    automations.forEach((a) => (map[a.id] = a.defaultOn));
    setOn(map);
  }, [automations]);

  if (!loaded) return <div className="h-screen" />;

  const active = automations.filter((a) => on[a.id]);
  const runsPerWeek = active.reduce((n, a) => n + a.runsPerWeek, 0);
  const hoursPerWeek = Math.round(
    active.reduce((n, a) => n + (a.runsPerWeek * a.minutesSavedEach) / 60, 0)
  );
  const avgSuccess = active.length
    ? Math.round(active.reduce((n, a) => n + a.successRate, 0) / active.length)
    : 0;

  const stats = [
    { k: `${active.length}`, v: "Active automations" },
    { k: fmtNumber(runsPerWeek), v: "Runs / week" },
    { k: `${fmtNumber(hoursPerWeek)} hrs`, v: "Saved / week" },
    { k: `${avgSuccess}%`, v: "Avg success rate" },
  ];

  return (
    <>
      <PageHeader
        title="Automations"
        subtitle="Your always-on workflows. Each one runs across your agents and connected apps."
        action={
          <button
            onClick={() => toast({ title: "Automation builder", desc: "Describe a workflow and ARSIS builds it for you." })}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-4 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            New automation
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <FadeIn key={s.v} delay={i}>
            <Card>
              <div className="font-display text-3xl font-bold text-gradient-brand">{s.k}</div>
              <div className="mt-1.5 text-sm text-white/55">{s.v}</div>
            </Card>
          </FadeIn>
        ))}
      </div>

      <div className="mt-4 grid gap-4">
        {automations.map((a, i) => {
          const agent = agentById(a.agent);
          const enabled = on[a.id];
          return (
            <FadeIn key={a.id} delay={i}>
              <Card className={`transition-opacity ${enabled ? "" : "opacity-60"}`}>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  {/* Title + agent */}
                  <div className="flex items-start gap-3 lg:w-64 lg:shrink-0">
                    <AgentAvatar name={agent.name} color={agent.color} size={40} />
                    <div>
                      <h3 className="font-display font-semibold text-white">{a.name}</h3>
                      <div className="text-xs text-white/45">by {agent.name}</div>
                    </div>
                  </div>

                  {/* Flow */}
                  <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-stretch">
                    <div className="flex-1 rounded-xl border border-white/8 bg-white/[0.02] p-3">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-white/35">When</div>
                      <div className="mt-1 text-sm text-white/75">{a.trigger}</div>
                    </div>
                    <div className="flex items-center justify-center px-1 text-white/30">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="flex-1 rounded-xl border border-white/8 bg-white/[0.02] p-3">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-white/35">Do</div>
                      <div className="mt-1 text-sm text-white/75">{a.action}</div>
                    </div>
                  </div>

                  {/* Stats + toggle */}
                  <div className="flex items-center justify-between gap-4 lg:w-56 lg:shrink-0 lg:justify-end">
                    <div className="text-right">
                      <div className="text-sm font-semibold text-white">{fmtNumber(a.runsPerWeek)}/wk</div>
                      <div className="flex items-center gap-1 text-[11px] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {a.successRate}% success
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setOn((s) => ({ ...s, [a.id]: !s[a.id] }));
                        toast({
                          title: `${a.name} ${enabled ? "paused" : "activated"}`,
                          kind: enabled ? "info" : "success",
                        });
                      }}
                      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                        enabled ? "bg-gradient-to-r from-brand-500 to-aurora-cyan" : "bg-white/10"
                      }`}
                      aria-label={`Toggle ${a.name}`}
                    >
                      <motion.span
                        layout
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        className={`absolute top-1 h-5 w-5 rounded-full bg-white ${enabled ? "left-6" : "left-1"}`}
                      />
                    </button>
                  </div>
                </div>

                {/* Apps */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/8 pt-3">
                  <span className="text-[11px] text-white/35">Uses</span>
                  {a.apps.map((id) => {
                    const app = integrationById(id);
                    if (!app) return null;
                    return (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-[11px] text-white/60"
                      >
                        <BrandLogo id={id} name={app.name} size={14} />
                        {app.name.split(" · ")[0]}
                      </span>
                    );
                  })}
                </div>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </>
  );
}
