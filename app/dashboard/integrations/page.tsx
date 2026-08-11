"use client";

import { useEffect, useState } from "react";
import { useProfile } from "@/components/useProfile";
import { PageHeader, Card, FadeIn } from "@/components/dashboard/ui";
import { BrandLogo } from "@/components/BrandLogo";
import {
  INTEGRATIONS,
  INTEGRATION_CATEGORIES,
  type Integration,
} from "@/lib/integrations";

const AI_SPOTLIGHT = [
  { id: "openai", name: "OpenAI" },
  { id: "anthropic", name: "Anthropic" },
  { id: "elevenlabs", name: "ElevenLabs" },
  { id: "gemini", name: "Google" },
];

export default function IntegrationsPage() {
  const { profile, loaded } = useProfile();
  const [connected, setConnected] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!loaded) return;
    const map: Record<string, boolean> = {};
    INTEGRATIONS.forEach((i) => {
      map[i.id] = Boolean(i.defaultConnected) || profile.tools.includes(i.id);
    });
    setConnected(map);
  }, [loaded, profile.tools]);

  if (!loaded) return <div className="h-screen" />;

  const connectedCount = Object.values(connected).filter(Boolean).length;

  return (
    <>
      <PageHeader
        title="Integrations"
        subtitle={`${connectedCount} connected · Litify, Filevine, phones, ads, and the rest of the PI stack.`}
      />

      <FadeIn>
        <Card className="mb-6 border-brand-400/20 bg-gradient-to-br from-brand-600/10 to-transparent">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-semibold text-white">
                Powered by the best AI on earth
              </h3>
              <p className="mt-1 text-sm text-white/55">
                ARSIS orchestrates frontier models so you don&apos;t have to choose.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {AI_SPOTLIGHT.map((m) => (
                <span
                  key={m.id}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80"
                >
                  <BrandLogo id={m.id} name={m.name} size={16} />
                  {m.name}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </FadeIn>

      <div className="space-y-8">
        {INTEGRATION_CATEGORIES.map((cat, ci) => {
          const items = INTEGRATIONS.filter((i) => i.category === cat);
          return (
            <div key={cat}>
              <div className="mb-3 flex items-center gap-3">
                <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-white/50">
                  {cat}
                </h2>
                <div className="h-px flex-1 bg-white/8" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((it, i) => (
                  <FadeIn key={it.id} delay={ci + i}>
                    <IntegrationCard
                      it={it}
                      connected={!!connected[it.id]}
                      onToggle={() =>
                        setConnected((c) => ({ ...c, [it.id]: !c[it.id] }))
                      }
                    />
                  </FadeIn>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function IntegrationCard({
  it,
  connected,
  onToggle,
}: {
  it: Integration;
  connected: boolean;
  onToggle: () => void;
}) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] p-2.5"
          style={{ boxShadow: `inset 0 0 0 1px ${it.color}33` }}
        >
          <BrandLogo id={it.id} name={it.name} size={28} />
        </span>
        {it.powers && (
          <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-white/50">
            {it.powers}
          </span>
        )}
      </div>
      <h3 className="mt-3 font-medium text-white">{it.name}</h3>
      <p className="mt-1 flex-1 text-xs leading-relaxed text-white/50">{it.desc}</p>
      <button
        onClick={onToggle}
        className={`mt-4 rounded-xl py-2.5 text-sm font-medium transition-colors ${
          connected
            ? "border border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
            : "border border-white/12 bg-white/5 text-white hover:bg-white/10"
        }`}
      >
        {connected ? "✓ Connected" : "Connect"}
      </button>
    </Card>
  );
}
