"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProfile } from "@/components/useProfile";
import { PageHeader, Card, FadeIn } from "@/components/dashboard/ui";
import { askBrain, SUGGESTED_QUESTIONS, type BrainAnswer } from "@/lib/brain";
import { INDUSTRY_LABELS } from "@/lib/profile";

type Msg =
  | { role: "user"; text: string }
  | { role: "brain"; answer: BrainAnswer };

const dataSources = [
  { name: "CMS (Filevine / Litify)", points: "1,840 matters", color: "#00c389" },
  { name: "Phones (RingCentral)", points: "2,104 calls", color: "#ff8800" },
  { name: "Gmail / Outlook", points: "1,940 threads", color: "#ea4335" },
  { name: "Google Calendar", points: "312 events", color: "#1a73e8" },
  { name: "Google & Meta Ads", points: "$28.4K spend", color: "#0866ff" },
  { name: "QuickBooks", points: "Fee & expense signals", color: "#2ca01c" },
];

export default function SecondBrainPage() {
  const { profile, loaded } = useProfile();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [thinking, setThinking] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const dataPoints = useMemo(
    () => (74000 + profile.leadsPerMonth * 37).toLocaleString(),
    [profile]
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const ask = (q: string) => {
    if (!q.trim()) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setThinking(true);
    const answer = askBrain(q, profile);
    setTimeout(() => {
      setThinking(false);
      setMessages((m) => [...m, { role: "brain", answer }]);
    }, 1100);
  };

  if (!loaded) return <div className="h-screen" />;

  return (
    <>
      <PageHeader
        title="Second Brain"
        subtitle={`Firm intelligence for ${profile.businessName} — CMS, phones, ads, and case data in plain English.`}
      />

      <FadeIn>
        <div className="mb-4 grid gap-3 sm:grid-cols-3">
          {[
            {
              t: "What it is",
              d: "A living model of your firm from CMS, phones, calendar, email, ads and case activity — not a generic chatbot.",
            },
            {
              t: "How it learns",
              d: "Every AI Worker action, matter stage change and intake updates the brain so answers stay current.",
            },
            {
              t: "What you get",
              d: "Ranked findings, severity, and a next action — deploy a worker or book a PI specialist.",
            },
          ].map((c) => (
            <Card key={c.t} className="border-brand-400/15 bg-gradient-to-br from-brand-600/10 to-transparent">
              <div className="text-sm font-semibold text-white">{c.t}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/55">{c.d}</p>
            </Card>
          ))}
        </div>
      </FadeIn>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {/* Chat */}
        <FadeIn>
          <Card className="flex h-[70vh] flex-col p-0">
            <div className="flex items-center gap-3 border-b border-white/8 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-cyan">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink-950" fill="currentColor">
                  <path d="M12 2l1.9 5.6L19.5 9l-5.6 1.9L12 16.5l-1.9-5.6L4.5 9l5.6-1.4L12 2z" />
                </svg>
              </span>
              <div>
                <div className="text-sm font-semibold text-white">Second Brain</div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Connected to 6 data sources · learning continuously
                </div>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-aurora-cyan">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-ink-950" fill="currentColor">
                      <path d="M12 2l1.9 5.6L19.5 9l-5.6 1.9L12 16.5l-1.9-5.6L4.5 9l5.6-1.4L12 2z" />
                    </svg>
                  </span>
                  <p className="max-w-sm text-white/55">
                    I know everything about {profile.businessName}. Ask me about
                    pipeline & conversion, case operations, marketing ROI, carriers,
                    attorney performance, or financial health.
                  </p>
                </div>
              )}

              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-4 py-3 text-sm text-white">
                    {m.text}
                  </div>
                ) : (
                  <BrainBubble key={i} answer={m.answer} />
                )
              )}

              {thinking && (
                <div className="flex items-center gap-2 text-sm text-white/50">
                  <span className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-aurora-cyan [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-aurora-pink" />
                  </span>
                  Analyzing your data…
                </div>
              )}
            </div>

            {/* Suggested + input */}
            <div className="border-t border-white/8 p-3">
              {messages.length === 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => ask(q)}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/65 transition-colors hover:border-brand-400/50 hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && ask(input)}
                  placeholder={`Ask anything about ${profile.businessName}…`}
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-brand-400"
                />
                <button
                  onClick={() => ask(input)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan text-ink-950 transition-transform hover:scale-105"
                  aria-label="Send"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </Card>
        </FadeIn>

        {/* Datacenter panel */}
        <div className="space-y-4">
          <FadeIn delay={1}>
            <Card className="border-brand-400/20 bg-gradient-to-br from-brand-600/12 to-transparent">
              <h3 className="font-display font-semibold text-white">Knowledge base</h3>
              <p className="mt-1 text-xs text-white/50">
                Everything ARSIS has learned about your business.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.03] p-3">
                  <div className="font-display text-2xl font-bold text-gradient-brand">
                    {dataPoints}
                  </div>
                  <div className="text-[11px] text-white/50">data points learned</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-3">
                  <div className="font-display text-2xl font-bold text-gradient-brand">
                    live
                  </div>
                  <div className="text-[11px] text-white/50">last updated</div>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-white/[0.03] p-3">
                <div className="text-xs text-white/50">Specialized in</div>
                <div className="mt-1 text-sm font-medium text-white">
                  {INDUSTRY_LABELS[profile.industry]}
                </div>
              </div>
            </Card>
          </FadeIn>

          <FadeIn delay={2}>
            <Card>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display font-semibold text-white">Data sources</h3>
                <span className="flex items-center gap-1.5 text-xs text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  syncing
                </span>
              </div>
              <div className="space-y-2.5">
                {dataSources.map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <span
                      className="h-8 w-8 shrink-0 rounded-lg"
                      style={{ backgroundColor: `${s.color}22`, border: `1px solid ${s.color}55` }}
                    >
                      <span className="flex h-full w-full items-center justify-center">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                      </span>
                    </span>
                    <div className="flex-1">
                      <div className="text-sm text-white/80">{s.name}</div>
                      <div className="text-[11px] text-white/40">{s.points}</div>
                    </div>
                    <span className="text-xs text-emerald-300">✓</span>
                  </div>
                ))}
              </div>
            </Card>
          </FadeIn>
        </div>
      </div>
    </>
  );
}

function BrainBubble({ answer }: { answer: BrainAnswer }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[92%] rounded-2xl rounded-bl-sm border border-brand-400/20 bg-gradient-to-br from-brand-600/12 to-transparent p-4"
    >
      <h4 className="font-display font-semibold text-white">{answer.headline}</h4>
      <p className="mt-1.5 text-sm leading-relaxed text-white/70">{answer.body}</p>
      <div className="mt-3 space-y-2">
        {answer.findings.map((f) => (
          <div key={f.label} className="rounded-lg border border-white/8 bg-white/[0.02] p-2.5">
            <div className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  f.severity === "good"
                    ? "bg-emerald-400"
                    : f.severity === "warn"
                    ? "bg-amber-400"
                    : "bg-rose-400"
                }`}
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                {f.label}
              </span>
            </div>
            <p className="mt-1 text-sm text-white/70">{f.detail}</p>
          </div>
        ))}
      </div>
      {answer.action && (
        <a
          href={answer.action.kind === "expert" ? "/dashboard/marketplace" : "/dashboard/agents"}
          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-cyan px-4 py-2 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
        >
          {answer.action.label} →
        </a>
      )}
    </motion.div>
  );
}
