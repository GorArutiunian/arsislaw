"use client";

import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "./primitives";

/** Simple bar chart — before vs after */
function BoostBars({
  before,
  after,
  label,
  unit = "%",
}: {
  before: number;
  after: number;
  label: string;
  unit?: string;
}) {
  const max = Math.max(before, after, 1);
  return (
    <div className="mt-5">
      <div className="mb-2 text-xs text-white/45">{label}</div>
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="w-14 shrink-0 text-[10px] uppercase tracking-wider text-white/35">
            Before
          </span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/8">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(before / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-white/25"
            />
          </div>
          <span className="w-12 text-right font-mono text-xs text-white/40">
            {before}
            {unit}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-14 shrink-0 text-[10px] uppercase tracking-wider text-aurora-cyan">
            With us
          </span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/8">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(after / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-aurora-cyan"
            />
          </div>
          <span className="w-12 text-right font-mono text-xs text-aurora-cyan">
            {after}
            {unit}
          </span>
        </div>
      </div>
    </div>
  );
}

const pillars = [
  {
    id: "agents",
    n: "01",
    name: "AI Workers",
    angle: "Do the work",
    oneLiner:
      "Five PI specialists: Intake, Client Communications, Case Follow-up, Marketing, Executive Assistant.",
    does: [
      "24/7 EN/ES intake · SOL & conflicts",
      "Client status, docs, escalations",
      "Records, demands, adjusters",
    ],
    boost: "More signed cases. Less drowned staff.",
    href: "#agents",
    color: "#41e0ff",
    chart: { before: 9, after: 16, label: "Intake conversion %", unit: "%" },
  },
  {
    id: "brain",
    n: "02",
    name: "Second Brain",
    angle: "See everything",
    oneLiner:
      "Firm intelligence in plain English — pipeline, operations, marketing ROI, carriers, attorneys, finances.",
    does: [
      "Ingests CMS, phones, ads, case data",
      "Answers ranked findings, not chart spam",
      "Triggers workers or human experts",
    ],
    boost: "Partners decide. The firm stops guessing.",
    href: "#second-brain",
    color: "#867dff",
    chart: { before: 20, after: 88, label: "Visibility on what’s working", unit: "%" },
  },
  {
    id: "experts",
    n: "03",
    name: "Expert Marketplace",
    angle: "Get a specialist",
    oneLiner:
      "PI-focused specialists on demand — marketing, fractional CFO, litigation finance, jury, illustrators, SEO.",
    does: [
      "Vetted PI specialists",
      "$300–$800 / session · 70/30 split",
      "Booked inside ARSIS when AI isn’t enough",
    ],
    boost: "Right expertise. No full-time payroll.",
    href: "#experts",
    color: "#a6ff4d",
    chart: { before: 21, after: 2, label: "Days to book expert help", unit: "d" },
  },
  {
    id: "crm",
    n: "04",
    name: "Integrated CRM & Case Data",
    angle: "One source of truth",
    oneLiner:
      "Litify, Filevine, CASEpeer, CloudLex, Neos, Clio Grow/Manage — or ARSIS built-in CRM.",
    does: [
      "Two-way matter & intake sync",
      "Phones, docs, ads connected",
      "Workers + Brain share the same file",
    ],
    boost: "Your stack finally works as one.",
    href: "#crm",
    color: "#ffb347",
    chart: { before: 4, after: 1, label: "Systems you chase daily", unit: "" },
  },
];

export function ThreePillars() {
  return (
    <section id="pillars" className="relative px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Four systems. One platform."
          title={
            <>
              Built for personal injury —{" "}
              <span className="text-gradient-brand">not generic SaaS</span>
            </>
          }
          subtitle="AI Workers, Second Brain, Expert Marketplace, and Integrated CRM & Case Data — working together so you answer every call, follow up on every case, and own your market."
        />

        <Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl gap-2 sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
            {[
              { t: "Workers", d: "Win intake" },
              { t: "Brain", d: "See the firm" },
              { t: "Experts", d: "Hard problems" },
              { t: "CRM", d: "One truth" },
            ].map((x) => (
              <div
                key={x.t}
                className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center"
              >
                <span className="font-display text-sm font-semibold text-white">
                  {x.t}
                </span>
                <span className="text-xs text-white/45">{x.d}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.id} delay={i}>
              <a
                href={p.href}
                className="card-hover group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-white/30">{p.n}</span>
                  <span
                    className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                    style={{
                      backgroundColor: `${p.color}22`,
                      color: p.color,
                    }}
                  >
                    {p.angle}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {p.oneLiner}
                </p>
                <ul className="mt-5 space-y-2">
                  {p.does.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-sm text-white/70"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: p.color }}
                      />
                      {d}
                    </li>
                  ))}
                </ul>
                <BoostBars {...p.chart} />
                <p className="mt-5 border-t border-white/8 pt-4 text-sm font-medium text-white/80">
                  {p.boost}
                </p>
                <span className="mt-3 text-xs text-brand-200 opacity-0 transition-opacity group-hover:opacity-100">
                  See how →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
