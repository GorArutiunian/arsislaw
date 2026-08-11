"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

type Command = {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Actions";
  keywords?: string;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      onClose();
      router.push(href);
    };
    return [
      { id: "overview", label: "Overview", hint: "Dashboard home", group: "Navigate", run: go("/dashboard") },
      { id: "agents", label: "AI Workers", hint: "Your firm stack", group: "Navigate", keywords: "workforce workers intake", run: go("/dashboard/agents") },
      { id: "automations", label: "Automations", hint: "Workflows", group: "Navigate", keywords: "workflow flows", run: go("/dashboard/automations") },
      { id: "brain", label: "Second Brain", hint: "Ask anything", group: "Navigate", keywords: "ai chat ask", run: go("/dashboard/second-brain") },
      { id: "crm", label: "Case CRM", hint: "Intakes & matters", group: "Navigate", keywords: "contacts cases intake", run: go("/dashboard/crm") },
      { id: "analytics", label: "Analytics", hint: "Metrics & funnels", group: "Navigate", keywords: "charts reports", run: go("/dashboard/analytics") },
      { id: "roi", label: "ROI & Savings", hint: "What you're saving", group: "Navigate", keywords: "savings money cost", run: go("/dashboard/roi") },
      { id: "integrations", label: "Integrations", hint: "Connected apps", group: "Navigate", keywords: "apps connect", run: go("/dashboard/integrations") },
      { id: "experts", label: "Experts", hint: "Marketplace", group: "Navigate", keywords: "marketplace hire", run: go("/dashboard/marketplace") },
      { id: "settings", label: "Settings", hint: "Plan & preferences", group: "Navigate", keywords: "billing plan account", run: go("/dashboard/settings") },
      { id: "ask", label: "Ask the Second Brain", hint: "How do I grow faster?", group: "Actions", keywords: "question", run: go("/dashboard/second-brain") },
      { id: "reconfigure", label: "Reconfigure firm stack", hint: "Re-run onboarding", group: "Actions", keywords: "onboarding setup", run: go("/onboarding") },
      { id: "site", label: "Back to website", hint: "arsis.ai", group: "Actions", keywords: "home landing", run: go("/") },
    ];
  }, [router, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        (c.keywords ?? "").includes(q)
    );
  }, [query, commands]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink-800/95 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/8 px-4">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white/40" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4-4" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search or jump to…"
                className="w-full bg-transparent py-4 text-white placeholder:text-white/35 focus:outline-none"
              />
              <kbd className="hidden rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-white/40 sm:block">
                esc
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <div className="px-3 py-8 text-center text-sm text-white/40">
                  No matches for &ldquo;{query}&rdquo;
                </div>
              )}
              {(["Navigate", "Actions"] as const).map((group) => {
                const items = filtered.filter((c) => c.group === group);
                if (items.length === 0) return null;
                return (
                  <div key={group} className="mb-1">
                    <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/35">
                      {group}
                    </div>
                    {items.map((c) => {
                      flatIndex++;
                      const isActive = flatIndex === active;
                      const idx = flatIndex;
                      return (
                        <button
                          key={c.id}
                          onMouseEnter={() => setActive(idx)}
                          onClick={c.run}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            isActive ? "bg-white/8" : "hover:bg-white/5"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs ${
                              isActive ? "bg-gradient-to-br from-brand-500 to-aurora-cyan text-ink-950" : "bg-white/5 text-white/60"
                            }`}
                          >
                            {c.label.slice(0, 1)}
                          </span>
                          <span className="flex-1 text-sm text-white">{c.label}</span>
                          <span className="text-xs text-white/35">{c.hint}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
