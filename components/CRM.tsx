"use client";

import { Reveal, SectionHeading } from "./primitives";

const crmFeatures = [
  "Matters, intakes & contacts",
  "Pipeline from call → signed retainer",
  "Automatic activity from AI Workers",
  "Deadline & SOL visibility",
  "Document & release tracking",
  "Partner & staff permissions",
  "Reports tied to fee outcomes",
  "Import from Litify / Filevine / Clio",
];

export function CRM() {
  return (
    <section id="crm" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="System 4 · Integrated CRM & Case Data"
          title={
            <>
              Works with what you already have —{" "}
              <span className="text-gradient-brand">or use ours.</span>
            </>
          }
          subtitle="Connect Litify, Filevine, CASEpeer, CloudLex, Neos, or Clio Grow/Manage. No dedicated CMS? Run ARSIS built-in CRM so Workers and humans share one file."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-hover h-full rounded-3xl border border-white/8 bg-white/[0.02] p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-aurora-cyan/15 text-aurora-cyan">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 12l2 2 4-4M7 7h10a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  Connect your CMS
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                Two-way sync of intakes, matters, and activity. AI Workers read
                and write directly. Every call, SMS, and follow-up logged.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Litify",
                  "Filevine",
                  "CASEpeer",
                  "CloudLex",
                  "Neos",
                  "Clio Grow / Manage",
                ].map((c) => (
                  <span
                    key={c}
                    className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs text-white/60"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "RingCentral",
                  "Twilio",
                  "Google Workspace",
                  "Microsoft 365",
                  "Google Ads",
                  "DocuSign",
                  "QuickBooks",
                ].map((c) => (
                  <span
                    key={c}
                    className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs text-white/45"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-brand-400/25 bg-gradient-to-br from-brand-600/15 to-transparent p-8">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/20 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/20 text-brand-200">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
                    <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
                  </svg>
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  Use the ARSIS CRM
                </h3>
              </div>
              <p className="relative mt-4 text-sm leading-relaxed text-white/60">
                Built-in CRM for firms without a dedicated CMS — native to AI
                Workers and Second Brain with zero integration friction.
              </p>
              <div className="relative mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {crmFeatures.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-sm text-white/70">
                    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M4 10.5l3.5 3.5L16 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
