"use client";

import { Reveal, SectionHeading } from "./primitives";

const problems = [
  {
    n: "01",
    title: "You lose intake calls you should win",
    body: "78% of injured callers hire the first firm that responds. After-hours voicemail and slow callbacks quietly hand seven-figure fee revenue to competitors.",
    stat: "$2.6M",
    statLabel: "annual loss framing · typical 10-attorney firm",
  },
  {
    n: "02",
    title: "Your team is drowning in admin",
    body: "Medical records, status updates, and adjuster chase can eat ~40% of the week. Talented lawyers and paralegals become copy-paste operators.",
    stat: "40%",
    statLabel: "of the week on admin",
  },
  {
    n: "03",
    title: "You're flying blind on the business",
    body: "Which marketing sources sign cases? Where does the funnel leak? Which carriers stall? Which attorneys outperform? Most firms guess.",
    stat: "Guesswork",
    statLabel: "instead of firm intelligence",
  },
  {
    n: "04",
    title: "Expertise you can't afford full-time",
    body: "You need a legal marketing strategist, fractional CFO, jury consultant, or medical illustrator — not another $200K hire sitting idle.",
    stat: "On demand",
    statLabel: "not full-time payroll",
  },
  {
    n: "05",
    title: "Your tech stack is a disaster",
    body: "Litify or Filevine plus a pile of disconnected phones, ads, calendars, and spreadsheets. Nothing talks. Nobody sees the whole firm.",
    stat: "Fragmented",
    statLabel: "CMS + tools",
  },
];

export function Problem() {
  return (
    <section id="problem" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Five battles every PI firm fights"
          title={
            <>
              Personal injury firms don’t lose from laziness.{" "}
              <span className="text-gradient-brand">They lose the race to respond.</span>
            </>
          }
          subtitle="If this feels familiar, you’re not alone — and you don’t need five more hires to fix it."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.n} delay={i}>
              <div className="card-hover group h-full rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-white/30">{p.n}</span>
                  <div className="max-w-[55%] text-right">
                    <div className="font-display text-2xl font-bold text-aurora-pink">
                      {p.stat}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-white/35">
                      {p.statLabel}
                    </div>
                  </div>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={5}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-brand-400/30 bg-gradient-to-br from-brand-600/20 to-transparent p-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-brand-200">
                  The ARSIS fix
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                  Answer every call.
                  <br />
                  Follow up on every case.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Four systems. One platform. Built for US personal injury —
                  so your lawyers own the market, not the busywork.
                </p>
              </div>
              <a
                href="/onboarding"
                className="mt-6 inline-flex text-sm font-semibold text-aurora-cyan hover:underline"
              >
                Try firm demo →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
