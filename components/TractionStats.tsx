"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Reveal, SectionHeading } from "./primitives";

const stats = [
  { value: 78, suffix: "%", label: "Hire the first firm", per: "that answers the call" },
  { value: 20, suffix: "+", label: "Signed cases / mo", per: "typical lift within 90 days" },
  { value: 120, suffix: "×", label: "ROI order of magnitude", per: "at $3,000 Growth plan" },
  { value: 30, suffix: "-day", label: "Performance guarantee", per: "on deployment" },
];

const pillars = [
  {
    title: "Answer every call",
    body: "78% of injured callers hire the first firm that responds. After-hours and overflow intake is where seven-figure fee revenue quietly leaves.",
  },
  {
    title: "Follow up on every case",
    body: "Medical records, status updates, and adjuster chase shouldn’t consume 40% of the week. Workers clear the pile so lawyers practice law.",
  },
  {
    title: "See everything happening",
    body: "Marketing sources, funnel leaks, carriers, and attorney performance — in one Second Brain, not five spreadsheets.",
  },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function TractionStats() {
  return (
    <section id="promise" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The math is simple"
          title={
            <>
              One promise:{" "}
              <span className="text-gradient-brand">own your market</span>
            </>
          }
          subtitle="Typical 10-attorney, ~$8M revenue PI firm — conversion 8.75% → 14–18%, ~+20 signed cases/mo, ~+$360K monthly fee revenue."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i}>
              <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <div className="font-mono text-xs text-aurora-cyan">0{i + 1}</div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i}>
              <div className="card-hover h-full rounded-2xl border border-white/8 bg-white/[0.02] p-6 text-center">
                <div className="font-display text-4xl font-bold text-gradient-brand sm:text-5xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-3 text-sm font-medium text-white/80">{s.label}</div>
                <div className="mt-1 text-xs text-white/40">{s.per}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2}>
          <div className="mt-10 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-6 text-center sm:p-8">
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
              <span className="font-semibold text-white">Think of it like this:</span>{" "}
              your lawyers are the trial team. ARSIS answers the phones, chases
              the records, updates the clients, and shows partners the scoreboard —
              so the firm wins more signed cases without burning out the people
              who win them.
            </p>
            <a
              href="/onboarding"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-6 py-3 font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              Calculate my firm’s upside →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
