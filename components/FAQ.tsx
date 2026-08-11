"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading } from "./primitives";

const faqs = [
  {
    q: "What exactly is ARSIS Law?",
    a: "ARSIS is the AI operations platform for US personal injury law firms — AI Workers, Second Brain firm intelligence, Expert Marketplace, and Integrated CRM & Case Data. Built by ARSI Solutions.",
  },
  {
    q: "Will this replace my intake staff or paralegals?",
    a: "No. Workers take overflow calls, status updates, and record chase. Your people keep client relationships, judgment, and the work that needs a lawyer.",
  },
  {
    q: "Does it work with Litify / Filevine / Clio?",
    a: "Yes. Launch integrations include Litify, Filevine, CASEpeer, CloudLex, Neos, and Clio Grow/Manage — plus phones, Google/Microsoft, Ads, DocuSign, and QuickBooks.",
  },
  {
    q: "How is pricing structured?",
    a: "Solo & Small $1,500/mo (up to 500 intake calls), Growth $3,000/mo (up to 1,500), Scale $5,000/mo (unlimited), Enterprise $8,000–$25,000/mo. $2,500 one-time setup. 30-day performance guarantee.",
  },
  {
    q: "What ROI should a mid-size firm expect?",
    a: "For a typical 10-attorney, ~$8M revenue firm: conversion 8.75% → 14–18%, roughly +20 signed cases/mo and +$360K monthly fee revenue — on the order of ~120× at $3,000/mo.",
  },
  {
    q: "Is client data safe for legal ethics?",
    a: "Designed with attorney-client privilege, bar-rule awareness, encryption, malpractice considerations, and partner control. Your data isn’t used to train public models.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-4 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Short answers.{" "}
              <span className="text-gradient-brand">For managing partners.</span>
            </>
          }
        />

        <div className="mt-14 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i % 3}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-brand-400/30 bg-white/[0.03]"
                      : "border-white/8 bg-white/[0.02]"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-base font-medium text-white">
                      {f.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/60 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-white/60">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
