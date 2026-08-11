"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import { useToast } from "@/components/dashboard/Toast";
import { recommend, estimateMonthly } from "@/lib/recommend";

const NOTIFS = [
  { agent: "Intake", color: "#41e0ff", text: "Qualified after-hours MVA · Filevine updated", time: "2m", unread: true },
  { agent: "Follow-up", color: "#867dff", text: "3 medical record requests overdue — chased", time: "14m", unread: true },
  { agent: "Brain", color: "#a78bfa", text: "Premises ads burning budget vs signed cases", time: "1h", unread: true },
  { agent: "Comms", color: "#ff5ce1", text: "Weekly status sent to 40 open clients", time: "3h", unread: false },
];

export function Topbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { profile } = useProfile();
  const { toast } = useToast();
  const [notifOpen, setNotifOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  const rec = recommend(profile);
  const coreCount = profile.selectedAgents?.length
    ? profile.selectedAgents.length
    : rec.recommendedIds.length;
  const catalogCount = profile.selectedCatalogIds?.length
    ? profile.selectedCatalogIds.length
    : 0;
  const selectedCount = coreCount + catalogCount;
  const estimate = estimateMonthly(selectedCount, profile.teamSize);

  useEffect(() => {
    setIsMac(
      typeof navigator !== "undefined" &&
        /mac|iphone|ipad/i.test(navigator.platform + navigator.userAgent)
    );
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const unread = NOTIFS.filter((n) => n.unread).length;

  return (
    <div className="sticky top-0 z-30 hidden border-b border-white/8 bg-ink-950/60 backdrop-blur-xl lg:block">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-8 py-3">
        {/* Search trigger */}
        <button
          onClick={onOpenPalette}
          className="group flex flex-1 items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:border-white/15"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-white/40" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4-4" strokeLinecap="round" />
          </svg>
          <span className="flex-1 text-sm text-white/40">Search or jump to anything…</span>
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/45">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
        </button>

        {/* Plan badge */}
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-2 rounded-xl border border-brand-400/25 bg-brand-600/10 px-3 py-2.5 text-sm transition-colors hover:bg-brand-600/20"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
          <span className="font-medium text-white">
            ${estimate.total.toLocaleString()}
          </span>
          <span className="text-white/40">/mo</span>
        </Link>

        {/* Notifications */}
        <div className="relative" ref={ref}>
          <button
            onClick={() => {
              setNotifOpen((v) => !v);
              setSeen(true);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-white/70 transition-colors hover:text-white"
            aria-label="Notifications"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {!seen && unread > 0 && (
              <span className="absolute right-2 top-2 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aurora-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora-cyan" />
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-white/10 bg-ink-800/95 shadow-2xl backdrop-blur-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="rounded-full bg-aurora-cyan/15 px-2 py-0.5 text-[10px] font-semibold text-aurora-cyan">
                    {unread} new
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto p-2">
                  {NOTIFS.map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/5"
                    >
                      <span
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-ink-950"
                        style={{ backgroundColor: n.color }}
                      >
                        {n.agent.slice(0, 2)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-white/80">{n.text}</p>
                        <p className="mt-0.5 text-xs text-white/35">{n.agent} · {n.time} ago</p>
                      </div>
                      {n.unread && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aurora-cyan" />}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setNotifOpen(false);
                    toast({ title: "All caught up", desc: "Marked all notifications as read." });
                  }}
                  className="block w-full border-t border-white/8 py-2.5 text-center text-xs text-white/50 transition-colors hover:text-white"
                >
                  Mark all as read
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Talk to sales */}
        <button
          onClick={() =>
            toast({
              title: "We'll be in touch",
              desc: "A specialist will reach out to book your rollout call.",
            })
          }
          className="rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-4 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
        >
          Talk to partners
        </button>

        {/* Avatar */}
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-cyan font-display text-sm font-bold text-ink-950">
          {profile.businessName.slice(0, 2).toUpperCase()}
        </span>
      </div>
    </div>
  );
}
