"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import { useToast } from "@/components/dashboard/Toast";
import { PageHeader, Card, FadeIn } from "@/components/dashboard/ui";
import { ModelBadge, ModelPicker } from "@/components/dashboard/ModelUI";
import {
  AGENTS,
  fullAgentConfig,
  type AgentConfig,
  type AgentId,
} from "@/lib/agents";
import { getModel } from "@/lib/models";
import { recommend } from "@/lib/recommend";

export default function AgentsPage() {
  const { profile, loaded, updateProfile } = useProfile();
  const { toast } = useToast();
  const rec = useMemo(() => recommend(profile), [profile]);
  const recommendedIds = useMemo(() => new Set(rec.recommendedIds), [rec]);

  const [enabled, setEnabled] = useState<Record<AgentId, boolean>>(() => {
    const map = {} as Record<AgentId, boolean>;
    AGENTS.forEach((a) => (map[a.id] = false));
    return map;
  });
  const [editing, setEditing] = useState<AgentId | null>(null);

  useEffect(() => {
    if (!loaded) return;
    const active = new Set<AgentId>(
      profile.selectedAgents?.length
        ? profile.selectedAgents
        : rec.recommendedIds
    );
    setEnabled(() => {
      const map = {} as Record<AgentId, boolean>;
      AGENTS.forEach((a) => (map[a.id] = active.has(a.id)));
      return map;
    });
  }, [loaded, profile.selectedAgents, rec.recommendedIds]);

  const persistEnabled = (next: Record<AgentId, boolean>) => {
    setEnabled(next);
    const selected = AGENTS.filter((a) => next[a.id]).map((a) => a.id);
    updateProfile({ selectedAgents: selected });
  };

  if (!loaded) return <div className="h-screen" />;

  const activeCount = Object.values(enabled).filter(Boolean).length;
  const editingAgent = editing ? AGENTS.find((a) => a.id === editing) : null;

  return (
    <>
      <PageHeader
        title="AI Workers"
        subtitle={`${activeCount} workers on for ${profile.businessName}. Edit model, tools, tone, and limits.`}
        action={
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Firm stack online
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {AGENTS.map((agent, i) => {
          const on = enabled[agent.id];
          const isRec = recommendedIds.has(agent.id);
          const modelId = profile.agentModels?.[agent.id] ?? agent.defaultModelId;
          const model = getModel(modelId);
          const cfg = fullAgentConfig(agent, profile.agentConfigs?.[agent.id]);

          return (
            <FadeIn key={agent.id} delay={Math.min(i, 8)}>
              <Card className={`h-full transition-colors ${on ? "border-white/12" : "opacity-75"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl font-display text-sm font-bold text-ink-950"
                      style={{ backgroundColor: agent.color }}
                    >
                      {agent.name.slice(0, 2)}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-semibold text-white">
                          {agent.name}
                        </h3>
                        {isRec && (
                          <span className="rounded-full bg-aurora-cyan/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-aurora-cyan">
                            recommended
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/45">{agent.role}</p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      persistEnabled({ ...enabled, [agent.id]: !enabled[agent.id] })
                    }
                    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                      on ? "bg-gradient-to-r from-brand-500 to-aurora-cyan" : "bg-white/10"
                    }`}
                    aria-label={`Toggle ${agent.name}`}
                  >
                    <motion.span
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white ${
                        on ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>

                <p className="mt-3 text-sm text-white/80">
                  <span className="font-semibold text-white/45">Does: </span>
                  {agent.does}
                </p>
                <p className="mt-1.5 text-sm text-white/65">
                  <span className="font-semibold text-white/45">Uses: </span>
                  <span className="text-aurora-cyan">{model.name}</span>
                  <span className="text-white/30"> · </span>
                  {cfg.tools.join(" · ")}
                </p>
                <p className="mt-2 text-xs text-emerald-300/75">{agent.helpsHumans}</p>

                <div className="mt-3 rounded-xl border border-white/8 bg-black/20 p-3">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                      AI model
                    </span>
                    <ModelBadge modelId={modelId} />
                  </div>
                  <p className="text-[11px] leading-relaxed text-white/55">
                    <span className="font-semibold text-white/70">Why {model.name}: </span>
                    {agent.modelWhy}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] text-white/40">
                  <span>
                    Tone: {cfg.tone} · {cfg.dailyLimit}/day
                    {cfg.autoHandoff ? " · auto-handoff" : ""}
                  </span>
                  <button
                    onClick={() => setEditing(agent.id)}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
                  >
                    Edit agent →
                  </button>
                </div>
              </Card>
            </FadeIn>
          );
        })}
      </div>

      {/* Edit drawer */}
      <AnimatePresence>
        {editing && editingAgent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
            onClick={() => setEditing(null)}
          >
            <motion.aside
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-ink-900/95 shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-white/8 p-5">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl font-display text-sm font-bold text-ink-950"
                    style={{ backgroundColor: editingAgent.color }}
                  >
                    {editingAgent.name.slice(0, 2)}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-white">
                      Edit {editingAgent.name}
                    </h2>
                    <p className="text-xs text-white/45">{editingAgent.role}</p>
                  </div>
                </div>
                <button
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-white/10 px-2.5 py-1 text-sm text-white/50 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-5">
                <p className="text-sm leading-relaxed text-white/60">
                  {editingAgent.description}
                </p>

                <BehaviorEditor
                  config={fullAgentConfig(
                    editingAgent,
                    profile.agentConfigs?.[editingAgent.id]
                  )}
                  toolOptions={Array.from(
                    new Set([
                      ...editingAgent.defaultTools,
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
                  )}
                  onChange={(config) => {
                    updateProfile((p) => ({
                      ...p,
                      agentConfigs: {
                        ...p.agentConfigs,
                        [editingAgent.id]: config,
                      },
                    }));
                    toast({
                      title: `${editingAgent.name} updated`,
                      desc: "Model tools & behavior saved.",
                    });
                  }}
                />

                <ModelPicker
                  selectedId={
                    profile.agentModels?.[editingAgent.id] ??
                    editingAgent.defaultModelId
                  }
                  recommendedId={editingAgent.defaultModelId}
                  why={editingAgent.modelWhy}
                  onPick={(modelId) => {
                    updateProfile((p) => ({
                      ...p,
                      agentModels: { ...p.agentModels, [editingAgent.id]: modelId },
                    }));
                    toast({
                      title: `Switched to ${getModel(modelId).name}`,
                      desc: `${editingAgent.name} now runs this AI version.`,
                    });
                  }}
                />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BehaviorEditor({
  config,
  onChange,
  toolOptions,
}: {
  config: AgentConfig;
  onChange: (c: AgentConfig) => void;
  toolOptions: string[];
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <h4 className="mb-3 text-sm font-semibold text-white">Tools & behavior</h4>
      <div className="space-y-4">
        <div>
          <div className="mb-1.5 text-xs text-white/45">Tools it can use</div>
          <div className="flex flex-wrap gap-1.5">
            {toolOptions.map((tool) => {
              const active = config.tools.includes(tool);
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...config,
                      tools: active
                        ? config.tools.filter((t) => t !== tool)
                        : [...config.tools, tool],
                    })
                  }
                  className={`rounded-lg border px-2.5 py-1 text-[11px] ${
                    active
                      ? "border-brand-400/40 bg-brand-600/15 text-white"
                      : "border-white/10 text-white/45"
                  }`}
                >
                  {tool}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-xs text-white/45">Tone</div>
          <div className="flex gap-2">
            {(["formal", "casual"] as const).map((t) => (
              <button
                key={t}
                onClick={() => onChange({ ...config, tone: t })}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  config.tone === t
                    ? "bg-gradient-to-r from-brand-500 to-aurora-cyan text-ink-950"
                    : "border border-white/10 bg-white/5 text-white/60"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex justify-between text-xs text-white/45">
            <span>Daily action limit</span>
            <span className="text-white/70">{config.dailyLimit}</span>
          </div>
          <input
            type="range"
            min={20}
            max={500}
            step={10}
            value={config.dailyLimit}
            onChange={(e) =>
              onChange({ ...config, dailyLimit: Number(e.target.value) })
            }
            className="w-full accent-aurora-cyan"
          />
        </div>

        <label className="flex items-center justify-between gap-3 text-sm text-white/70">
          Auto-handoff to humans
          <button
            type="button"
            onClick={() => onChange({ ...config, autoHandoff: !config.autoHandoff })}
            className={`relative h-7 w-12 rounded-full transition-colors ${
              config.autoHandoff
                ? "bg-gradient-to-r from-brand-500 to-aurora-cyan"
                : "bg-white/10"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                config.autoHandoff ? "left-6" : "left-1"
              }`}
            />
          </button>
        </label>
      </div>
    </div>
  );
}
