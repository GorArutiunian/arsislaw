"use client";

import { Reveal, SectionHeading } from "./primitives";
import { PLANS, SETUP_FEE, EXPERT_SESSION } from "@/lib/pricing";

export function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Simple pricing. Fast deployment."
          title={
            <>
              Plans sized to your firm.{" "}
              <span className="text-gradient-brand">Not à la carte chaos.</span>
            </>
          }
          subtitle={`$${SETUP_FEE.toLocaleString()} one-time setup. 30-day performance guarantee. Expert sessions $${EXPERT_SESSION.min}–$${EXPERT_SESSION.max} with a ${EXPERT_SESSION.split} marketplace split.`}
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-6 ${
                  plan.highlighted
                    ? "border-brand-400/40 bg-gradient-to-br from-brand-600/20 to-transparent"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                {plan.highlighted && (
                  <span className="mb-3 w-fit rounded-full bg-brand-500/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-100">
                    Most chosen
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-white">
                  {plan.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-white">
                    {plan.priceLabel}
                  </span>
                  <span className="text-sm text-white/40">{plan.unit}</span>
                </div>
                <p className="mt-1 text-xs text-white/45">{plan.attorneys}</p>
                <p className="mt-0.5 text-xs font-medium text-aurora-cyan">
                  {plan.intakeCalls}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  {plan.blurb}
                </p>
                <ul className="mt-5 flex-1 space-y-2">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-white/70"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/onboarding"
                  className={`mt-6 flex w-full items-center justify-center rounded-xl py-3 text-sm font-semibold transition-transform hover:scale-[1.02] ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-brand-600 to-brand-400 text-white"
                      : "border border-white/15 bg-white/5 text-white"
                  }`}
                >
                  {plan.id === "enterprise" ? "Talk to us →" : "Start demo →"}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2}>
          <div className="mt-8 rounded-3xl border border-brand-400/25 bg-gradient-to-br from-brand-600/15 to-transparent p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-xl font-semibold text-white">
                  The math is simple. The impact is enormous.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  Typical 10-attorney, ~$8M revenue PI firm: conversion 8.75% →
                  14–18%, roughly +20 signed cases/mo and +$360K monthly fee
                  revenue — on the order of ~120× ROI at the Growth plan
                  ($3,000/mo).
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 px-6 py-5 lg:min-w-[220px]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Setup
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-white">
                  ${SETUP_FEE.toLocaleString()}
                  <span className="text-base font-normal text-white/40">
                    {" "}
                    one-time
                  </span>
                </p>
                <p className="mt-2 text-xs text-white/45">
                  30-day performance guarantee
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
