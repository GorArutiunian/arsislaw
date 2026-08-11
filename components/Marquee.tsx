"use client";

import { BrandLogo, brandIdFromName } from "./BrandLogo";

const integrations = [
  "Litify",
  "Filevine",
  "CASEpeer",
  "CloudLex",
  "Neos",
  "Clio",
  "RingCentral",
  "Twilio",
  "Google Workspace",
  "Microsoft 365",
  "Google Ads",
  "DocuSign",
  "QuickBooks",
  "OpenAI",
  "Anthropic",
  "ElevenLabs",
  "Gmail",
  "Slack",
  "Meta",
];

export function Marquee() {
  const row = [...integrations, ...integrations];
  return (
    <section className="relative border-y border-white/5 py-10">
      <div className="mx-auto mb-6 max-w-6xl px-4">
        <p className="text-center font-mono text-xs uppercase tracking-[0.3em] text-white/35">
          Works with the CMS and tools PI firms already run
        </p>
      </div>
      <div className="mask-fade-x relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-3 pr-3">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/70"
            >
              <span className="flex h-6 w-6 items-center justify-center">
                <BrandLogo id={brandIdFromName(name)} name={name} size={20} />
              </span>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
