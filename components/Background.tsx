"use client";

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* Aurora blobs */}
      <div className="absolute -left-[10%] top-[-10%] h-[45rem] w-[45rem] rounded-full bg-brand-600/25 blur-[120px] animate-aurora-move" />
      <div
        className="absolute right-[-10%] top-[10%] h-[38rem] w-[38rem] rounded-full bg-aurora-cyan/15 blur-[130px] animate-aurora-move"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-15%] left-[25%] h-[40rem] w-[40rem] rounded-full bg-aurora-pink/10 blur-[140px] animate-aurora-move"
        style={{ animationDelay: "-12s" }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_40%,rgba(5,5,16,0.9))]" />
    </div>
  );
}
