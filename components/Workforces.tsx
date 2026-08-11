"use client";

import { Reveal, SectionHeading } from "./primitives";
import { AGENTS } from "@/lib/agents";
import { HELPER_CATALOG, HELPER_LIBRARY_SIZE } from "@/lib/helperCatalog";

export function Workforces() {
  const preview = HELPER_CATALOG.slice(0, 18);

  return (
    <section id="agents" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="System 1 · AI Workers"
          title={
            <>
              Five specialized workers{" "}
              <span className="text-gradient-brand">built for PI firms</span>
            </>
          }
          subtitle="Intake, client care, case follow-up, marketing, and partner EA. Your attorneys keep strategy, clients, and the courtroom."
        />

        <div className="mt-10 rounded-2xl border border-brand-400/20 bg-brand-600/10 px-5 py-4 text-center text-sm text-white/70">
          <span className="font-semibold text-white">5 core AI Workers</span>{" "}
          plus a {HELPER_LIBRARY_SIZE}+ specialty library for records chase,
          demands, liens, reviews, and more — matched after you describe your firm.
        </div>

        <h3 className="mt-14 font-display text-sm font-semibold uppercase tracking-widest text-white/45">
          Core AI Workers
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AGENTS.map((a, i) => (
            <Reveal key={a.id} delay={i % 3}>
              <div className="card-hover group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-ink-950"
                    style={{ backgroundColor: a.color }}
                  >
                    {a.name.slice(0, 2)}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-aurora-cyan">
                    {a.timeSaved}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {a.name}
                  <span className="ml-2 text-sm font-normal text-white/40">
                    · {a.role}
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {a.tagline}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/45">
                  <span className="text-emerald-300/90">Helps humans: </span>
                  {a.helpsHumans}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="mt-16 font-display text-sm font-semibold uppercase tracking-widest text-white/45">
          Peek at the specialty library
        </h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((h, i) => (
            <Reveal key={h.id} delay={i % 6}>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
                <div className="text-sm font-medium text-white">{h.name}</div>
                <div className="mt-1 text-xs text-white/45">{h.blurb}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-white/45">
          +{HELPER_LIBRARY_SIZE - preview.length} more matched to your practice in the
          demo →
        </p>
      </div>
    </section>
  );
}
