"use client";

import { Reveal } from "./primitives";

export function DemoCTA() {
  return (
    <section id="demo" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 p-10 text-center sm:p-16">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-600/25 via-ink-900 to-aurora-cyan/10" />
            <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-brand-500/30 blur-[100px]" />
            <div className="absolute -bottom-20 -left-20 -z-10 h-72 w-72 rounded-full bg-aurora-cyan/20 blur-[100px]" />

            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-brand-100">
              Ready to own your market?
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Answer every call. Follow up on every case.{" "}
              <span className="text-gradient-brand">See everything.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/65">
              Tell us your firm size, case types, CMS, and call volume. See your
              ARSIS Law stack in minutes — no card required.
            </p>
            <a
              href="/onboarding"
              className="group mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              Try firm demo
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
