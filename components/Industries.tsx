"use client";

import { Reveal, SectionHeading } from "./primitives";
import { INDUSTRY_LABELS, INDUSTRY_BLURBS, type Industry } from "@/lib/profile";

const FEATURED: Industry[] = [
  "personal_injury",
  "auto_accident",
  "premises",
  "workers_comp",
  "medical_malpractice",
  "mass_tort",
  "product_liability",
  "employment",
  "family",
  "criminal",
  "immigration",
  "other_legal",
];

export function Industries() {
  return (
    <section id="industries" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Who it’s for"
          title={
            <>
              Built for US personal injury —{" "}
              <span className="text-gradient-brand">ready for adjacent practices</span>
            </>
          }
          subtitle="Primary focus: PI firms that live on intake calls and case velocity. Same stack helps related practices that answer phones and chase files."
        />

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((id, i) => (
            <Reveal key={id} delay={i % 3}>
              <div className="card-hover group h-full rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <div className="mb-3 h-1 w-8 rounded-full bg-gradient-to-r from-brand-500 to-aurora-cyan transition-all duration-500 group-hover:w-14" />
                <h3 className="font-display text-base font-semibold text-white">
                  {INDUSTRY_LABELS[id]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/50">
                  {INDUSTRY_BLURBS[id]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/45">
          Starting with personal injury. Path to all US law firms — same operations
          DNA, practice-specific workers.
        </p>
      </div>
    </section>
  );
}
