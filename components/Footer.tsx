"use client";

import { Logo } from "./primitives";

const groups = [
  {
    title: "Platform",
    links: [
      { label: "AI Workers", href: "#agents" },
      { label: "Second Brain", href: "#second-brain" },
      { label: "Expert Marketplace", href: "#experts" },
      { label: "CRM & Case Data", href: "#crm" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Firm",
    links: [
      { label: "The five battles", href: "#problem" },
      { label: "How it works", href: "#how" },
      { label: "Practice areas", href: "#industries" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Launch demo", href: "/onboarding" },
      { label: "Open dashboard", href: "/dashboard" },
      { label: "Integrations", href: "/dashboard/integrations" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 px-4 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              ARSIS Law — the AI operations platform for US personal injury law
              firms. Answer every call. Follow up on every case. See everything.
              Own your market.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              ARSI Solutions · United States
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="font-display text-sm font-semibold text-white">
                {g.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-white/50 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} ARSI Solutions. All rights reserved.
          </p>
          <p className="font-mono text-xs text-white/30">
            ARSIS · The AI operations platform for US PI law firms
          </p>
        </div>
      </div>
    </footer>
  );
}
