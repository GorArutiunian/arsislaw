"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const PILLARS = [
  {
    title: "AI Workers",
    body: "Intake, client care, case follow-up, marketing, and partner EA — built for PI.",
    detail: "EN/ES · Litify · Filevine · RingCentral · DocuSign",
  },
  {
    title: "Second Brain",
    body: "Ask what’s broken in the firm — pipeline, carriers, ads, attorney performance.",
    detail: "CMS · phones · ads · case data · plain-English answers",
  },
  {
    title: "Expert Marketplace",
    body: "PI specialists on demand — marketing, fractional CFO, jury, medical illustrators.",
    detail: "$300–$800 / session · 70/30 split · booked inside ARSIS",
  },
  {
    title: "Integrated CRM & Case Data",
    body: "Works with Litify, Filevine, CASEpeer, CloudLex, Neos, Clio — or use ours.",
    detail: "One source of truth for workers, brain, and humans",
  },
];

const FEED = [
  { who: "Intake", line: "Qualified MVA · Spanish · Filevine updated", uses: "Twilio · Filevine" },
  { who: "Follow", line: "Chased 6 medical record requests", uses: "Litify · Gmail" },
  { who: "Brain", line: "After-hours intake leaking — fix first", uses: "Second Brain" },
  { who: "Comms", line: "Status updates → 40 clients", uses: "SMS · CMS" },
  { who: "Exec", line: "Partner briefing · 2 SOL flags", uses: "Claude · Calendar" },
  { who: "Expert", line: "Legal SEO strategist Thu 11:00", uses: "Marketplace" },
];

export function Hero() {
  const [pillar, setPillar] = useState(0);
  const [feedIdx, setFeedIdx] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const a = window.setInterval(
      () => setPillar((p) => (p + 1) % PILLARS.length),
      4200
    );
    const b = window.setInterval(
      () => setFeedIdx((i) => (i + 1) % FEED.length),
      2600
    );
    return () => {
      window.clearInterval(a);
      window.clearInterval(b);
    };
  }, [reduce]);

  const active = PILLARS[pillar];
  const event = FEED[feedIdx];

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#050510]" />
        <motion.div
          className="absolute -left-40 top-0 h-[560px] w-[560px] rounded-full bg-brand-600/40 blur-[130px]"
          animate={
            reduce
              ? undefined
              : { x: [0, 50, 0], y: [0, 35, 0], scale: [1, 1.06, 1] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-15%] top-32 h-[500px] w-[500px] rounded-full bg-brand-500/25 blur-[120px]"
          animate={
            reduce
              ? undefined
              : { x: [0, -40, 0], y: [0, -25, 0], scale: [1, 1.1, 1] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 h-[280px] w-[280px] rounded-full bg-brand-400/10 blur-[100px]"
          animate={
            reduce ? undefined : { y: [0, -30, 0], opacity: [0.35, 0.6, 0.35] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(134,125,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(134,125,255,0.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
          animate={
            reduce ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050510] via-[#050510]/85 to-transparent" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-4 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-32">
        <div className="relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <Image
              src="/arsis-mark.png"
              alt=""
              width={44}
              height={48}
              priority
              className="h-11 w-auto drop-shadow-[0_0_22px_rgba(91,52,245,0.55)]"
            />
            <span className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ARSIS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.5rem] font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.2rem]"
          >
            The AI operations platform
            <br />
            <span className="bg-gradient-to-r from-white via-brand-200 to-brand-300 bg-clip-text text-transparent">
              for US personal injury firms.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="mt-5 max-w-lg text-lg leading-relaxed text-white/60"
          >
            Answer every call. Follow up on every case. See everything happening.
            Own your market. — AI Workers, Second Brain, Expert Marketplace, and
            your CMS — one platform from ARSI Solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-7 space-y-3"
          >
            {PILLARS.map((p, i) => (
              <button
                key={p.title}
                type="button"
                onClick={() => setPillar(i)}
                className={`flex w-full items-start gap-3 rounded-xl px-1 py-1.5 text-left transition-opacity ${
                  pillar === i ? "opacity-100" : "opacity-45 hover:opacity-75"
                }`}
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    pillar === i ? "bg-brand-400" : "bg-white/25"
                  }`}
                />
                <span>
                  <span className="font-display text-sm font-semibold text-white">
                    {p.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-white/55">
                    {p.body}
                  </span>
                </span>
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="/onboarding"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-400 px-7 py-3.5 font-semibold text-white shadow-[0_0_40px_-10px_rgba(91,52,245,0.7)] transition-transform hover:scale-[1.03]"
            >
              Try firm demo
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#pillars"
              className="inline-flex items-center justify-center px-3 py-3 text-sm font-medium text-white/50 transition-colors hover:text-white"
            >
              See the four systems
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-sm text-white/35"
          >
            Free · ~3 minutes · 30-day performance guarantee
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            aria-hidden
            className="absolute -inset-10 rounded-full bg-brand-600/30 blur-3xl"
            animate={reduce ? undefined : { opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0a0a16]/95 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]"
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/arsis-mark.png"
                  alt=""
                  width={22}
                  height={24}
                  className="h-5 w-auto"
                />
                <span className="font-display text-sm font-semibold text-white">
                  What ARSIS Law is doing
                </span>
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-brand-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
                Live
              </span>
            </div>

            <div className="border-b border-white/8 px-5 py-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-brand-300/80">
                      0{pillar + 1}
                    </span>
                    <p className="font-display text-lg font-semibold text-white">
                      {active.title}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {active.body}
                  </p>
                  <p className="mt-2 text-xs text-white/40">{active.detail}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex gap-1.5">
                {PILLARS.map((p, i) => (
                  <button
                    key={p.title}
                    type="button"
                    aria-label={p.title}
                    onClick={() => setPillar(i)}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      i === pillar ? "bg-brand-400" : "bg-white/12"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="px-5 py-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                Happening now
              </p>
              <div className="relative h-[72px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={event.who + feedIdx}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex items-center gap-3"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/90 font-display text-xs font-bold text-white">
                      {event.who.slice(0, 2)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {event.line}
                      </p>
                      <p className="truncate text-xs text-white/40">
                        Uses {event.uses}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="border-t border-white/8 bg-brand-600/[0.06] px-5 py-4">
              <p className="text-sm leading-relaxed text-white/55">
                Typical 10-attorney firm: conversion{" "}
                <span className="font-semibold text-white">8.75% → 14–18%</span>
                , ~+20 signed cases/mo, ~$360K monthly fee revenue — ~120× at
                $3K/mo.
              </p>
              <a
                href="/onboarding"
                className="mt-3 inline-flex text-sm font-semibold text-brand-200 transition-colors hover:text-white"
              >
                Size your firm →
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
