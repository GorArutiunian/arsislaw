"use client";

import { useState } from "react";
import { useProfile } from "@/components/useProfile";
import { PageHeader, Card, FadeIn } from "@/components/dashboard/ui";
import { EXPERT_SESSION } from "@/lib/pricing";

const detected = {
  issue: "Organic PI search traffic down 22% over 6 weeks",
  cause: "SEO decline on high-intent injury keywords after a Google update",
  impact: "Missed signed cases from organic — not just form fills",
};

const experts = [
  {
    name: "Priya Nair",
    role: "Legal SEO & Content",
    category: "SEO",
    rating: 4.9,
    reviews: 128,
    price: 450,
    blurb: "Recovered organic intake for 40+ PI firms. Technical + content SEO.",
    color: "#41e0ff",
  },
  {
    name: "Marcus Feld",
    role: "Legal Marketing Strategist",
    category: "Marketing",
    rating: 4.8,
    reviews: 94,
    price: 550,
    blurb: "Google & Meta for PI — spend mapped to signed retainers, not CPL vanity.",
    color: "#0866ff",
  },
  {
    name: "Elena Rossi",
    role: "PI-Focused Fractional CFO",
    category: "Finance",
    rating: 5.0,
    reviews: 61,
    price: 700,
    blurb: "Fee pipeline, cash flow, and case-cost forecasting for injury firms.",
    color: "#a6ff4d",
  },
  {
    name: "David Osei",
    role: "Case Value Assessment",
    category: "Case value",
    rating: 4.9,
    reviews: 143,
    price: 600,
    blurb: "Damages framing and settlement ranges for complex PI matters.",
    color: "#867dff",
  },
  {
    name: "Hana Kim",
    role: "Jury Consultant",
    category: "Litigation",
    rating: 4.7,
    reviews: 77,
    price: 800,
    blurb: "Focus groups and theme development for high-stakes PI trials.",
    color: "#ff5ce1",
  },
  {
    name: "Tom Walsh",
    role: "Practice Management",
    category: "Operations",
    rating: 4.8,
    reviews: 52,
    price: 500,
    blurb: "Intake ops, staffing models, and CMS workflow for growing PI firms.",
    color: "#ffb347",
  },
];

const categories = ["All", "SEO", "Marketing", "Finance", "Case value", "Litigation", "Operations"];

export default function MarketplacePage() {
  const { loaded } = useProfile();
  const [filter, setFilter] = useState("All");
  const [booked, setBooked] = useState<string | null>(null);

  if (!loaded) return <div className="h-screen" />;

  const list =
    filter === "All" ? experts : experts.filter((e) => e.category === filter);

  return (
    <>
      <PageHeader
        title="Expert Marketplace"
        subtitle={`PI specialists on demand · $${EXPERT_SESSION.min}–$${EXPERT_SESSION.max}/session · ${EXPERT_SESSION.splitNote}`}
      />

      <FadeIn>
        <Card className="mb-6 border-aurora-pink/25 bg-gradient-to-br from-aurora-pink/10 to-transparent">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-aurora-pink">
            <span className="h-2 w-2 animate-pulse rounded-full bg-aurora-pink" />
            Second Brain flagged an issue
          </div>
          <p className="mt-3 text-sm text-white/80">
            <span className="font-semibold text-white">{detected.issue}.</span>{" "}
            {detected.cause}. Impact: {detected.impact}.
          </p>
          <p className="mt-2 text-xs text-white/45">
            Recommended: Legal Marketing Strategist + Legal SEO specialist.
          </p>
        </Card>
      </FadeIn>

      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filter === c
                ? "bg-brand-500/30 text-brand-100"
                : "bg-white/5 text-white/50 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e, i) => (
          <FadeIn key={e.name} delay={i % 3}>
            <Card className="flex h-full flex-col">
              <div className="flex items-start gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl font-display text-sm font-bold text-ink-950"
                  style={{ backgroundColor: e.color }}
                >
                  {e.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-semibold text-white">{e.name}</div>
                  <div className="text-xs text-white/50">{e.role}</div>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{e.blurb}</p>
              <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-4">
                <div>
                  <div className="font-display text-lg font-bold text-white">
                    ${e.price}
                    <span className="text-sm font-normal text-white/40">/session</span>
                  </div>
                  <div className="text-[11px] text-white/40">
                    ★ {e.rating} · {e.reviews} reviews
                  </div>
                </div>
                <button
                  onClick={() => setBooked(e.name)}
                  className="rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-3.5 py-2 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
                >
                  {booked === e.name ? "Booked ✓" : "Book"}
                </button>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </>
  );
}
