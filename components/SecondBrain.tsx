"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, SectionHeading } from "./primitives";

const conversations = [
  {
    q: "How is our intake pipeline converting?",
    a: "You handled ~400 intake opportunities this month. Conversion sits near the PI baseline (~8.75%). After-hours voicemail is the leak — 78% of injured callers hire the first firm that responds. Firms on ARSIS typically lift to 14–18% within 90 days by answering live EN/ES and never dropping follow-up. Want me to estimate signed-case upside for your call volume?",
  },
  {
    q: "Where are case operations stuck?",
    a: "Three bottlenecks. First, 38 medical record requests are older than 14 days. Second, 3 demand packages are due within 10 days with incomplete treatment summaries. Third, ~40 open clients had no proactive status update in 21+ days. Case Follow-up + Client Communications Workers clear most of this without attorney interrupt — want me to prioritize by fee exposure?",
  },
  {
    q: "What's our marketing ROI vs signed cases?",
    a: "I matched spend to signed retainers — not form fills. Google Ads on MVA keywords is healthy; premises keywords are burning budget. Only 18% of settled clients were asked for a Google review. Referrals convert 2.1× paid. Recommended: reallocate premises spend, turn on review asks, and book a Legal Marketing Strategist for the SEO gap.",
  },
];

const domains = [
  { name: "Pipeline & conversion", desc: "Intake volume, speed-to-lead, consult and retainer rates." },
  { name: "Case operations", desc: "Records, treatment, demands, adjuster stalls, deadlines." },
  { name: "Marketing ROI", desc: "Ads spend vs signed cases, reviews, referral share." },
  { name: "Insurance carrier intelligence", desc: "Settlement speed, lowballs, and stall patterns by carrier." },
  { name: "Attorney performance", desc: "Caseload balance, time-to-demand, settlement velocity." },
  { name: "Financial health", desc: "Fee pipeline, leakage from missed intake, plan ROI." },
];

export function SecondBrain() {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const full = conversations[active].a;
    setTyped("");
    setTyping(true);
    let i = 0;
    const tick = () => {
      i += 3;
      setTyped(full.slice(0, i));
      if (i < full.length) {
        timer.current = setTimeout(tick, 12);
      } else {
        setTyping(false);
      }
    };
    timer.current = setTimeout(tick, 350);
    return () => clearTimeout(timer.current);
  }, [active]);

  return (
    <section id="second-brain" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="System 2 · Second Brain"
          title={
            <>
              See everything happening{" "}
              <span className="text-gradient-brand">in your firm.</span>
            </>
          }
          subtitle="Ask plain-English questions about pipeline, operations, marketing ROI, carriers, attorneys, and financial health — get ranked findings, not chart spam."
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
          {[
            {
              t: "Ingests the firm",
              d: "CMS, phones, calendar, ads, and case activity stream into one living model.",
            },
            {
              t: "Reasons in plain English",
              d: "Ask 'where are we leaking signed cases?' and get severity-ranked findings.",
            },
            {
              t: "Triggers action",
              d: "Activates the right AI Worker — or books a vetted PI specialist when needed.",
            },
          ].map((c) => (
            <div
              key={c.t}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"
            >
              <div className="font-display text-sm font-semibold text-white">{c.t}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/50">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="flex h-full flex-col gap-3">
              <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-white/40">
                Ask anything, in plain English
              </p>
              {conversations.map((c, i) => (
                <button
                  key={c.q}
                  onClick={() => setActive(i)}
                  className={`group rounded-2xl border p-4 text-left transition-all duration-300 ${
                    active === i
                      ? "border-brand-400/50 bg-brand-600/10"
                      : "border-white/8 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                        active === i
                          ? "bg-gradient-to-br from-brand-500 to-aurora-cyan text-ink-950"
                          : "bg-white/5 text-white/60"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        active === i ? "text-white" : "text-white/65"
                      }`}
                    >
                      {c.q}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="glass-strong flex h-full min-h-[24rem] flex-col rounded-3xl p-6">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-cyan">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink-950" fill="currentColor">
                      <path d="M12 2l1.9 5.6L19.5 9l-5.6 1.9L12 16.5l-1.9-5.6L4.5 9l5.6-1.4L12 2z" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">Second Brain</div>
                    <div className="text-xs text-emerald-300">Analyzing live firm data</div>
                  </div>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 font-mono text-[10px] text-white/40">
                  Firm intelligence
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-end gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`q-${active}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-4 py-3 text-sm text-white"
                  >
                    {conversations[active].q}
                  </motion.div>
                </AnimatePresence>

                <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-brand-400/20 bg-gradient-to-br from-brand-600/15 to-transparent px-4 py-3.5 text-sm leading-relaxed text-white/85">
                  {typed}
                  {typing && (
                    <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-aurora-cyan" />
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d, i) => (
            <Reveal key={d.name} delay={i % 3}>
              <div className="card-hover h-full rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <h4 className="font-display text-sm font-semibold text-white">
                  {d.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-white/50">
                  {d.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
