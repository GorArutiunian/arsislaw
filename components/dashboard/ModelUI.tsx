"use client";

import { MODEL_CATALOG, TIER_LABELS, getModel, type AIModel } from "@/lib/models";

export function MeterBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-10 text-[10px] uppercase tracking-wider text-white/40">{label}</span>
      <div className="flex flex-1 gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-sm ${
              i < value ? "bg-aurora-cyan/80" : "bg-white/10"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function ModelCard({
  model,
  selected,
  recommended,
  why,
  onSelect,
}: {
  model: AIModel;
  selected?: boolean;
  recommended?: boolean;
  why?: string;
  onSelect?: () => void;
}) {
  const Tag = onSelect ? "button" : "div";
  return (
    <Tag
      type={onSelect ? "button" : undefined}
      onClick={onSelect}
      className={`w-full rounded-xl border p-3.5 text-left transition-all ${
        selected
          ? "border-brand-400/50 bg-brand-600/15"
          : "border-white/10 bg-white/[0.02] hover:border-white/20"
      } ${onSelect ? "cursor-pointer" : ""}`}
    >
      <div className="flex items-start gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-ink-950"
          style={{ backgroundColor: model.color }}
        >
          {model.provider.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-sm font-semibold text-white">{model.name}</span>
            <span className="rounded-full bg-white/8 px-1.5 py-0.5 text-[10px] text-white/50">
              {TIER_LABELS[model.tier]}
            </span>
            {recommended && (
              <span className="rounded-full bg-aurora-cyan/15 px-1.5 py-0.5 text-[10px] font-semibold text-aurora-cyan">
                Recommended
              </span>
            )}
            {selected && (
              <span className="rounded-full bg-brand-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-brand-200">
                Active
              </span>
            )}
          </div>
          <div className="text-[11px] text-white/40">{model.provider}</div>
          <p className="mt-1.5 text-xs leading-relaxed text-white/60">{model.blurb}</p>
          {why && (
            <p className="mt-2 rounded-lg border border-aurora-cyan/15 bg-aurora-cyan/5 px-2.5 py-1.5 text-[11px] leading-relaxed text-aurora-cyan/90">
              <span className="font-semibold">Why this model: </span>
              {why}
            </p>
          )}
          <div className="mt-2.5 flex flex-wrap gap-1">
            {model.strengths.map((s) => (
              <span
                key={s}
                className="rounded-md border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-white/50"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-2.5 space-y-1">
            <MeterBar value={model.speed} label="Speed" />
            <MeterBar value={6 - model.cost} label="Value" />
          </div>
        </div>
      </div>
    </Tag>
  );
}

export function ModelBadge({ modelId }: { modelId: string }) {
  const m = getModel(modelId);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-white/70">
      <span
        className="flex h-4 w-4 items-center justify-center rounded text-[8px] font-bold text-ink-950"
        style={{ backgroundColor: m.color }}
      >
        {m.provider.slice(0, 1)}
      </span>
      {m.name}
    </span>
  );
}

export function ModelPicker({
  selectedId,
  recommendedId,
  why,
  onPick,
}: {
  selectedId: string;
  recommendedId?: string;
  why?: string;
  onPick: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-white">AI model version</h4>
        <span className="text-[11px] text-white/40">Each agent can run a different model</span>
      </div>
      {why && selectedId === (recommendedId ?? selectedId) && (
        <p className="rounded-lg border border-aurora-cyan/15 bg-aurora-cyan/5 px-3 py-2 text-xs text-aurora-cyan/90">
          <span className="font-semibold">Why this default: </span>
          {why}
        </p>
      )}
      <div className="grid max-h-[420px] gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
        {MODEL_CATALOG.map((m) => (
          <ModelCard
            key={m.id}
            model={m}
            selected={m.id === selectedId}
            recommended={m.id === recommendedId}
            onSelect={() => onPick(m.id)}
          />
        ))}
      </div>
    </div>
  );
}
