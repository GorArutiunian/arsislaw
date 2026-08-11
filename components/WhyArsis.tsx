"use client";

import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "./primitives";

const reasons = [
  {
    title: "Built only for PI operations",
    body: "Intake scripts, SOL checks, medical records, adjusters, and fee economics — not a generic chatbot bolted onto law.",
  },
  {
    title: "Four systems, one mission",
    body: "Workers, Second Brain, Experts, and CMS data work together so the firm grows — not a pile of random apps.",
  },
  {
    title: "Your lawyers stay lawyers",
    body: "We clear intake overflow and admin. We don’t take client relationships or courtroom judgment.",
  },
  {
    title: "ROI you can show partners",
    body: "Conversion lift, signed cases, and fee revenue — framed against $3K–$5K/mo plans, not vanity dashboards.",
  },
  {
    title: "Works with your CMS",
    body: "Litify, Filevine, CASEpeer, CloudLex, Neos, Clio — connect what you already run.",
  },
  {
    title: "Ethics & control",
    body: "Privilege-aware design, bar-rule awareness, human escalation, and partner control over every worker.",
  },
];

function GrowthSpark() {
  return (
    <svg viewBox="0 0 320 120" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id="gline" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5b34f5" />
          <stop offset="100%" stopColor="#41e0ff" />
        </linearGradient>
        <linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#41e0ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#41e0ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 95 L40 88 L80 90 L120 70 L160 62 L200 45 L240 38 L280 22 L320 18 L320 120 L0 120 Z"
        fill="url(#gfill)"
      />
      <motion.path
        d="M0 95 L40 88 L80 90 L120 70 L160 62 L200 45 L240 38 L280 22 L320 18"
        fill="none"
        stroke="url(#gline)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      <text x="8" y="14" className="fill-white/40" style={{ fontSize: 10 }}>
        Signed cases / fee revenue
      </text>
      <text x="230" y="14" className="fill-aurora-cyan" style={{ fontSize: 10 }}>
        ↑ with ARSIS
      </text>
    </svg>
  );
}

export function WhyArsis() {
  return (
    <section id="why" className="relative px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why ARSIS Law"
          title={
            <>
              Why PI firms choose us{" "}
              <span className="text-gradient-brand">(and stay)</span>
            </>
          }
          subtitle="Not hype — six plain reasons for managing partners who are done losing intake."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i % 3}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                  <div className="font-mono text-[10px] text-aurora-cyan">
                    0{i + 1}
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {r.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={1}>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600/15 to-transparent p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-white">
                The simple picture
              </h3>
              <p className="mt-2 text-sm text-white/55">
                Without ARSIS, missed calls and admin hold growth down. With
                Workers, Second Brain, Experts, and CMS — the line goes up.
              </p>
              <div className="mt-6 rounded-2xl border border-white/8 bg-ink-950/50 p-4">
                <GrowthSpark />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { k: "14–18%", v: "typical conversion" },
                  { k: "~120×", v: "ROI at $3K/mo" },
                  { k: "30-day", v: "performance guarantee" },
                ].map((s) => (
                  <div key={s.v}>
                    <div className="font-display text-xl font-bold text-gradient-brand sm:text-2xl">
                      {s.k}
                    </div>
                    <div className="mt-1 text-[11px] text-white/45">{s.v}</div>
                  </div>
                ))}
              </div>
              <a
                href="/onboarding"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-5 py-3.5 font-semibold text-ink-950 transition-transform hover:scale-[1.02]"
              >
                See what my firm gets →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
