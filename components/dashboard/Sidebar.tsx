"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/primitives";
import { useProfile } from "@/components/useProfile";
import { INDUSTRY_LABELS } from "@/lib/profile";

const nav = [
  { label: "Overview", href: "/dashboard", icon: IconGrid },
  { label: "AI Workers", href: "/dashboard/agents", icon: IconBolt },
  { label: "Automations", href: "/dashboard/automations", icon: IconFlow },
  { label: "Second Brain", href: "/dashboard/second-brain", icon: IconBrain },
  { label: "Case CRM", href: "/dashboard/crm", icon: IconUsers },
  { label: "Analytics", href: "/dashboard/analytics", icon: IconChart },
  { label: "ROI & Savings", href: "/dashboard/roi", icon: IconCoins },
  { label: "Integrations", href: "/dashboard/integrations", icon: IconPlug },
  { label: "Experts", href: "/dashboard/marketplace", icon: IconStar },
  { label: "Settings", href: "/dashboard/settings", icon: IconGear },
];

export function Sidebar() {
  const pathname = usePathname();
  const { profile } = useProfile();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="glass-strong sticky top-0 z-40 flex items-center justify-between px-4 py-3 lg:hidden">
        <Link href="/dashboard">
          <Logo />
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1">
            <span className={`h-0.5 w-5 bg-white transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 flex-col border-r border-white/8 bg-ink-900/80 backdrop-blur-xl transition-transform lg:flex lg:translate-x-0 ${
          open ? "flex translate-x-0" : "hidden -translate-x-full"
        }`}
      >
        <div className="border-b border-white/8 p-5">
          <Link href="/" className="inline-block">
            <Logo />
          </Link>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-gradient-to-r from-brand-600/25 to-transparent text-white"
                    : "text-white/55 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className={`transition-colors ${
                    active ? "text-aurora-cyan" : "text-white/40 group-hover:text-white/70"
                  }`}
                >
                  <Icon />
                </span>
                {item.label}
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-aurora-cyan shadow-[0_0_8px_2px_rgba(65,224,255,0.7)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Business badge */}
        <div className="border-t border-white/8 p-3">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-aurora-cyan font-display text-sm font-bold text-ink-950">
              {profile.businessName.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-white">
                {profile.businessName}
              </div>
              <div className="truncate text-xs text-white/45">
                {INDUSTRY_LABELS[profile.industry]}
              </div>
            </div>
          </div>
          <Link
            href="/onboarding"
            className="mt-2 block rounded-lg px-3 py-2 text-center text-xs text-white/40 transition-colors hover:text-white"
          >
            Reconfigure firm stack
          </Link>
        </div>
      </aside>
    </>
  );
}

/* Icons */
function IconGrid() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}
function IconBolt() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinejoin="round" />
    </svg>
  );
}
function IconBrain() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 3a3 3 0 00-3 3 3 3 0 00-1 5.8V15a3 3 0 003 3M9 3a2.5 2.5 0 013 2.5M9 3v18M15 3a3 3 0 013 3 3 3 0 011 5.8V15a3 3 0 01-3 3M15 3a2.5 2.5 0 00-3 2.5M15 21v-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20a6 6 0 0112 0M16 5.5a3 3 0 010 6M18 20a6 6 0 00-3-5.2" strokeLinecap="round" />
    </svg>
  );
}
function IconPlug() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 01-12 0V8zM12 17v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconStar() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18.8 6.2 21.9l1.1-6.5L2.6 9.8l6.5-.9L12 3z" strokeLinejoin="round" />
    </svg>
  );
}
function IconFlow() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="4" width="6" height="5" rx="1.5" />
      <rect x="15" y="15" width="6" height="5" rx="1.5" />
      <path d="M6 9v4a4 4 0 004 4h5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconChart() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 20V4M4 20h16" strokeLinecap="round" />
      <path d="M8 16v-3M12 16V9M16 16v-6M20 16V6" strokeLinecap="round" />
    </svg>
  );
}
function IconCoins() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="9" cy="6" rx="6" ry="2.6" />
      <path d="M3 6v5c0 1.4 2.7 2.6 6 2.6M3 11v5c0 1.4 2.7 2.6 6 2.6" strokeLinecap="round" />
      <ellipse cx="16" cy="15" rx="5" ry="2.4" />
      <path d="M11 15v4c0 1.3 2.2 2.4 5 2.4s5-1.1 5-2.4v-4" strokeLinecap="round" />
    </svg>
  );
}
function IconGear() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3a2 2 0 110-4h.1a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.6 1.6 0 001.8.3H9a1.6 1.6 0 001-1.5V3a2 2 0 114 0v.1a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.6 1.6 0 00-.3 1.8V9a1.6 1.6 0 001.5 1H21a2 2 0 110 4h-.1a1.6 1.6 0 00-1.5 1z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
