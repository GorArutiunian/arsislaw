"use client";

import { Reveal, SectionHeading } from "./primitives";
import { EXPERT_SESSION } from "@/lib/pricing";

const experts = [
  "Legal Marketing Strategists",
  "PI-Focused Fractional CFOs",
  "Litigation Finance",
  "Jury Consultants",
  "Medical Illustrators",
  "Practice Management Consultants",
  "Legal SEO & Content",
  "Case Value Assessment Specialists",
];

export function Marketplace() {
  return (
    <section id="experts" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="System 3 · Expert Marketplace"
              title={
                <>
                  The specialists PI firms need.{" "}
                  <span className="text-gradient-brand">On demand.</span>
                </>
              }
              subtitle={`AI Workers cover daily ops. For hard problems — marketing strategy, finance, jury, illustrations — book a vetted specialist inside ARSIS. Sessions typically $${EXPERT_SESSION.min}–$${EXPERT_SESSION.max}. Experts keep 70%; ARSIS 30%.`}
            />

            <div className="mt-8 flex flex-wrap gap-2.5">
              {experts.map((e, i) => (
                <Reveal key={e} delay={i % 4} as="span">
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70">
                    {e}
                  </span>
                </Reveal>
              ))}
            </div>

            <Reveal delay={2}>
              <div className="mt-8 rounded-2xl border border-aurora-lime/20 bg-aurora-lime/[0.04] p-5">
                <p className="text-sm leading-relaxed text-white/70">
                  <span className="font-semibold text-white">
                    Vetted for PI. Tracked in ARSIS.
                  </span>{" "}
                  Second Brain can recommend the right specialist when AI isn’t
                  enough — no agency retainers, no full-time hire you can’t fill.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={1}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-600/20 to-aurora-cyan/10 blur-2xl" />
              <div className="glass-strong relative rounded-3xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-aurora-pink">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-aurora-pink" />
                  Issue detected
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  Organic PI search traffic is{" "}
                  <span className="font-semibold text-white">down 22%</span> over
                  6 weeks. Paid premises keywords are burning budget vs. signed
                  cases.
                </p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-xs uppercase tracking-wider text-brand-200">
                    Recommended action
                  </div>
                  <p className="mt-2 text-sm text-white/75">
                    Book a Legal Marketing Strategist + Legal SEO specialist.{" "}
                    <span className="text-white">3 experts available.</span>
                  </p>

                  <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 p-3">
                    <div>
                      <div className="font-display text-lg font-bold text-white">
                        ${EXPERT_SESSION.min}–${EXPERT_SESSION.max}
                        <span className="text-sm font-normal text-white/50">
                          /session
                        </span>
                      </div>
                      <div className="text-xs text-white/45">
                        {EXPERT_SESSION.splitNote}
                      </div>
                    </div>
                    <button className="rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-4 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-105">
                      Book consultation
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {["PI-vetted", "Session-based", "Tracked in ARSIS"].map((t) => (
                    <div
                      key={t}
                      className="rounded-lg border border-white/8 bg-white/[0.02] p-2.5 text-center text-[11px] text-white/55"
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
