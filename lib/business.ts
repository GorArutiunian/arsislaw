import { INDUSTRY_LABELS, type Profile } from "./profile";

export type Metric = {
  label: string;
  value: string;
  delta: number;
  spark: number[];
};

export type BusinessSnapshot = {
  metrics: Metric[];
  pipeline: { stage: string; count: number; value: number }[];
  revenueSeries: { month: string; value: number }[];
  channels: { name: string; leads: number; color: string }[];
};

function seededSpark(base: number, n = 12, variance = 0.25) {
  const out: number[] = [];
  let v = base * (1 - variance);
  for (let i = 0; i < n; i++) {
    v += (base * variance * 2 * (i / n)) * (0.6 + 0.4 * Math.sin(i * 1.3));
    out.push(Math.max(0, Math.round(v)));
  }
  return out;
}

export function buildSnapshot(profile: Profile): BusinessSnapshot {
  const leads = profile.leadsPerMonth;
  const signed = Math.round(leads * 0.14);
  const feeRevenue = Math.round(signed * 18000);
  const responseMin = 1.4;

  const metrics: Metric[] = [
    {
      label: "Intake calls this month",
      value: leads.toLocaleString(),
      delta: 11,
      spark: seededSpark(leads / 12),
    },
    {
      label: "Avg answer time",
      value: `${responseMin.toFixed(1)}m`,
      delta: -82,
      spark: seededSpark(18, 12, 0.5).reverse(),
    },
    {
      label: "Signed retainers",
      value: signed.toLocaleString(),
      delta: 28,
      spark: seededSpark(signed / 12),
    },
    {
      label: "Est. fee pipeline",
      value: `$${(feeRevenue / 1000).toFixed(0)}K`,
      delta: 22,
      spark: seededSpark(feeRevenue / 12000),
    },
  ];

  const pipeline = [
    { stage: "New intake", count: Math.round(leads * 0.4), value: feeRevenue * 0.25 },
    { stage: "Qualified", count: Math.round(leads * 0.28), value: feeRevenue * 0.4 },
    { stage: "Consult booked", count: Math.round(leads * 0.2), value: feeRevenue * 0.55 },
    { stage: "Retainer out", count: Math.round(leads * 0.16), value: feeRevenue * 0.7 },
    { stage: "Signed", count: signed, value: feeRevenue },
  ];

  const months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const revenueSeries = months.map((m, i) => ({
    month: m,
    value: Math.round(feeRevenue * (0.55 + i * 0.09)),
  }));

  const channels = [
    { name: "Google / SEO", leads: Math.round(leads * 0.32), color: "#41e0ff" },
    { name: "Paid ads", leads: Math.round(leads * 0.28), color: "#ff5ce1" },
    { name: "Referrals", leads: Math.round(leads * 0.24), color: "#a6ff4d" },
    { name: "Prior clients", leads: Math.round(leads * 0.16), color: "#867dff" },
  ];

  return { metrics, pipeline, revenueSeries, channels };
}

export function industryLabel(profile: Profile) {
  return INDUSTRY_LABELS[profile.industry];
}

export type ActivityItem = {
  agent: string;
  color: string;
  text: string;
  time: string;
};

export function buildActivity(): ActivityItem[] {
  return [
    {
      agent: "Intake",
      color: "#41e0ff",
      text: "Qualified MVA intake in Spanish · booked consult",
      time: "just now",
    },
    {
      agent: "Follow-up",
      color: "#867dff",
      text: "Re-requested MRI records from 3 providers",
      time: "2m",
    },
    {
      agent: "Comms",
      color: "#ff5ce1",
      text: "Sent weekly status to 22 open clients",
      time: "6m",
    },
    {
      agent: "Exec",
      color: "#a6ff4d",
      text: "Partner briefing ready — 2 SOL risks flagged",
      time: "11m",
    },
    {
      agent: "Marketing",
      color: "#ffb347",
      text: "Mapped $3.1K Google spend → 2 signed cases",
      time: "18m",
    },
    {
      agent: "Intake",
      color: "#41e0ff",
      text: "Conflict check clear · retainer sent via DocuSign",
      time: "26m",
    },
    {
      agent: "Follow-up",
      color: "#867dff",
      text: "Nudged State Farm adjuster on stalled claim",
      time: "34m",
    },
    {
      agent: "Comms",
      color: "#ff5ce1",
      text: "Escalated settlement question to assigned attorney",
      time: "41m",
    },
  ];
}
