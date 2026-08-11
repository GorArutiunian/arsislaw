"use client";

import { Reveal, SectionHeading } from "./primitives";

const steps = [
  {
    n: "1",
    title: "Tell us about your firm",
    body: "Firm size, case types, CMS, and intake call volume — plain questions, no jargon.",
  },
  {
    n: "2",
    title: "Deploy your AI stack",
    body: "We turn on the five AI Workers, Second Brain, marketplace access, and your CMS connection.",
  },
  {
    n: "3",
    title: "Own the market",
    body: "Every call answered. Every case followed up. Partners see the firm clearly — and grow.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="How you get started"
          title={
            <>
              Three steps.{" "}
              <span className="text-gradient-brand">Built for busy partners.</span>
            </>
          }
          subtitle="If you can describe your PI practice, you can run ARSIS Law."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i}>
              <div className="relative h-full rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-cyan font-display text-lg font-bold text-ink-950">
                  {s.n}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
