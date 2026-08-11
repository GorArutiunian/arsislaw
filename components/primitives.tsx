"use client";

import { motion, useInView, type Variants } from "framer-motion";
import Image from "next/image";
import { useRef, type ReactNode } from "react";

/* ---------------- Brand Logo ---------------- */

export function Logo({
  className = "",
  markOnly = false,
  size = 36,
}: {
  className?: string;
  /** Show the cube mark without the ARSIS wordmark */
  markOnly?: boolean;
  size?: number;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src="/arsis-mark.png"
        alt="ARSIS"
        width={size}
        height={Math.round(size * (373 / 344))}
        priority
        className="w-auto drop-shadow-[0_0_14px_rgba(91,52,245,0.4)]"
        style={{ height: size }}
      />
      {!markOnly && (
        <span className="font-display text-xl font-bold tracking-tight text-white">
          ARSIS
        </span>
      )}
    </div>
  );
}

/* ---------------- Scroll Reveal ---------------- */

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "span" | "li";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      custom={delay}
      variants={revealVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/* ---------------- Section Heading ---------------- */

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-brand-200">
      <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan shadow-[0_0_10px_2px_rgba(65,224,255,0.8)]" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex max-w-3xl flex-col gap-5 ${
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={1}>
        <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={2}>
          <p className="text-lg leading-relaxed text-white/60">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
