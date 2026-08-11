"use client";

import { useMemo } from "react";
import { useProfile } from "@/components/useProfile";
import { PageHeader, Card, FadeIn } from "@/components/dashboard/ui";
import { buildSnapshot } from "@/lib/business";

const firstNames = ["James", "Sophia", "Liam", "Olivia", "Noah", "Emma", "Ava", "Lucas", "Mia", "Ethan", "Isla", "Leo"];
const lastNames = ["Carter", "Bennett", "Hughes", "Reid", "Fisher", "Doyle", "Mercer", "Vance", "Ellis", "Grant", "Shaw", "Nolan"];
const companies = ["MVA — rear end", "Premises — slip", "Workers' comp", "Dog bite", "Truck accident", "Med mal consult", "Product liability", "UM/UIM claim", "Wrongful death", "Motorcycle", "Rideshare", "Nursing home"];
const stages = ["New intake", "Qualified", "Consult booked", "Retainer out", "Signed"];
const owners = [
  { name: "Intake", color: "#41e0ff" },
  { name: "Follow-up", color: "#867dff" },
  { name: "Comms", color: "#ff5ce1" },
];
const activities = ["Intake logged", "Called", "Consult booked", "Records chased", "Status sent", "Retainer out"];

function seedContacts(count: number) {
  const rows = [];
  for (let i = 0; i < count; i++) {
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[(i * 3) % lastNames.length];
    rows.push({
      name: `${fn} ${ln}`,
      company: companies[(i * 5) % companies.length],
      stage: stages[(i * 7) % stages.length],
      value: 3000 + ((i * 1700) % 22000),
      owner: owners[i % owners.length],
      activity: activities[(i * 2) % activities.length],
      time: `${(i % 12) + 1}h ago`,
    });
  }
  return rows;
}

const stageColor: Record<string, string> = {
  "New intake": "#41e0ff",
  Qualified: "#867dff",
  "Consult booked": "#a6ff4d",
  "Retainer out": "#ffb347",
  Signed: "#34d399",
};

export default function CRMPage() {
  const { profile, loaded } = useProfile();
  const snapshot = useMemo(() => buildSnapshot(profile), [profile]);
  const contacts = useMemo(() => seedContacts(10), []);

  if (!loaded) return <div className="h-screen" />;

  return (
    <>
      <PageHeader
        title="Case CRM"
        subtitle="Intakes, matters and activity — kept current by your AI Workers."
        action={
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/70">
            {profile.hasCRM ? "Synced with your CMS" : "ARSIS built-in CRM"}
          </div>
        }
      />

      {/* Pipeline board */}
      <FadeIn>
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {snapshot.pipeline.map((p) => (
            <Card key={p.stage} className="text-center">
              <div className="flex items-center justify-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: stageColor[p.stage] }}
                />
                <span className="text-xs uppercase tracking-wider text-white/50">
                  {p.stage}
                </span>
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-white">
                {p.count}
              </div>
              <div className="mt-1 text-xs text-white/40">
                ${(p.value / 1000).toFixed(0)}K
              </div>
            </Card>
          ))}
        </div>
      </FadeIn>

      {/* Contacts table */}
      <FadeIn delay={1}>
        <Card className="p-0">
          <div className="flex items-center justify-between border-b border-white/8 p-4">
            <h3 className="font-display font-semibold text-white">Recent contacts</h3>
            <span className="text-xs text-white/45">Auto-logged by your agents</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-white/40">
                  <th className="p-4 font-medium">Contact</th>
                  <th className="p-4 font-medium">Company</th>
                  <th className="p-4 font-medium">Stage</th>
                  <th className="p-4 font-medium">Value</th>
                  <th className="p-4 font-medium">Handled by</th>
                  <th className="p-4 font-medium">Last activity</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c, i) => (
                  <tr
                    key={i}
                    className="border-t border-white/5 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-xs font-medium text-white/80">
                          {c.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                        <span className="font-medium text-white">{c.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-white/60">{c.company}</td>
                    <td className="p-4">
                      <span
                        className="rounded-full px-2.5 py-1 text-xs font-medium"
                        style={{
                          backgroundColor: `${stageColor[c.stage]}22`,
                          color: stageColor[c.stage],
                        }}
                      >
                        {c.stage}
                      </span>
                    </td>
                    <td className="p-4 font-medium text-white/80">
                      ${c.value.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold text-ink-950"
                          style={{ backgroundColor: c.owner.color }}
                        >
                          {c.owner.name.slice(0, 2)}
                        </span>
                        <span className="text-white/60">{c.owner.name}</span>
                      </span>
                    </td>
                    <td className="p-4 text-white/50">
                      {c.activity} · {c.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </FadeIn>
    </>
  );
}
