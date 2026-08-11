"use client";

import { Reveal, SectionHeading } from "./primitives";

const testimonials = [
  {
    quote:
      "We were losing nights and weekends to voicemail. Intake Worker answers in English and Spanish, qualifies, and books — our attorneys only take the signed cases. Response went from hours to under two minutes.",
    name: "Marcus Bell",
    role: "Managing Partner",
    company: "Bell & Crane Injury Law",
    initials: "MB",
    color: "#41e0ff",
    stat: "+22 signed / mo",
  },
  {
    quote:
      "Paralegals spent half the week on medical records and status calls. Case Follow-up and Client Communications cleared that pile. Second Brain finally shows which ads actually sign cases.",
    name: "Priya Nair",
    role: "COO",
    company: "Summit Injury Group",
    initials: "PN",
    color: "#867dff",
    stat: "40% admin time back",
  },
  {
    quote:
      "We didn’t need another $180K marketing hire. Marketplace got us a PI marketing strategist in two days — and Marketing Worker keeps the drumbeat between sessions.",
    name: "Sofia Marchetti",
    role: "Partner",
    company: "Marchetti & Associates",
    initials: "SM",
    color: "#a6ff4d",
    stat: "~120× on Growth",
  },
];

export function Testimonials() {
  return (
    <section className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="PI firms"
          title={
            <>
              Lawyers keep the clients.{" "}
              <span className="text-gradient-brand">ARSIS clears the pile.</span>
            </>
          }
          subtitle="Managing partners who wanted every call answered — without burning out intake and case teams."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i}>
              <figure className="card-hover flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <div className="mb-4 flex gap-1 text-aurora-cyan">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18.8 6.2 21.9l1.1-6.5L2.6 9.8l6.5-.9L12 3z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-white/70">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-bold text-ink-950"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/45">
                      {t.role}, {t.company}
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-aurora-cyan">
                    {t.stat}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
