"use client";

import { useState } from "react";

/** Local brand assets in /public/brands (svg preferred, png fallback) */
const EXT: Record<string, "svg" | "png"> = {
  openai: "svg",
  anthropic: "svg",
  elevenlabs: "svg",
  gemini: "svg",
  google: "svg",
  "google-ads": "svg",
  meta: "svg",
  hubspot: "svg",
  salesforce: "svg",
  pipedrive: "png",
  whatsapp: "svg",
  gmail: "svg",
  slack: "svg",
  "google-cal": "svg",
  linkedin: "svg",
  stripe: "svg",
  bullhorn: "png",
  zoho: "svg",
  "zoho-crm": "svg",
  clio: "png",
  leap: "png",
  close: "png",
  freshsales: "svg",
  copper: "png",
  monday: "png",
  "monday-crm": "png",
  outlook: "svg",
  "microsoft-outlook": "svg",
  vincere: "png",
};

function resolveId(id: string) {
  return id.toLowerCase().replace(/\s+/g, "-");
}

function assetBase(id: string) {
  const key = resolveId(id);
  if (EXT[key] != null) return key;
  if (key.startsWith("zoho")) return "zoho";
  if (key.startsWith("monday")) return "monday";
  if (key.includes("outlook")) return "outlook";
  return key;
}

function assetPath(id: string) {
  const base = assetBase(id);
  const ext = EXT[base] ?? "png";
  return `/brands/${base}.${ext}`;
}

export function BrandLogo({
  id,
  name,
  size = 28,
  className = "",
}: {
  id: string;
  name?: string;
  size?: number;
  className?: string;
}) {
  const src = assetPath(id);
  const [failed, setFailed] = useState(false);

  if (failed) {
    const letter =
      (name ?? id).replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase() || "?";
    return (
      <span
        className={`inline-flex items-center justify-center rounded bg-white/15 text-[10px] font-bold text-white ${className}`}
        style={{ width: size, height: size }}
        aria-label={name ?? id}
      >
        {letter}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name ?? id}
      width={size}
      height={size}
      className={`object-contain ${className}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/** Map a display name (e.g. "Filevine") to a logo id */
export function brandIdFromName(name: string): string {
  const n = name.toLowerCase().trim();
  if (n.includes("litify")) return "litify";
  if (n.includes("filevine")) return "filevine";
  if (n.includes("casepeer")) return "casepeer";
  if (n.includes("cloudlex")) return "cloudlex";
  if (n.includes("neos")) return "neos";
  if (n.includes("clio")) return "clio";
  if (n.includes("ringcentral")) return "ringcentral";
  if (n.includes("twilio")) return "twilio";
  if (n.includes("docusign")) return "docusign";
  if (n.includes("quickbooks")) return "quickbooks";
  if (n.includes("microsoft") || n.includes("365")) return "outlook";
  if (n.includes("google workspace") || n.includes("workspace")) return "google";
  if (n.includes("hubspot")) return "hubspot";
  if (n.includes("salesforce")) return "salesforce";
  if (n.includes("pipedrive")) return "pipedrive";
  if (n.includes("bullhorn")) return "bullhorn";
  if (n.includes("vincere")) return "vincere";
  if (n.includes("zoho")) return "zoho";
  if (n.includes("leap")) return "leap";
  if (n === "close") return "close";
  if (n.includes("fresh")) return "freshsales";
  if (n.includes("copper")) return "copper";
  if (n.includes("monday")) return "monday";
  if (n.includes("google calendar") || n.includes("google-cal")) return "google-cal";
  if (n.includes("outlook")) return "outlook";
  if (n.includes("whatsapp")) return "whatsapp";
  if (n.includes("openai") || n.includes("chatgpt")) return "openai";
  if (n.includes("anthropic") || n.includes("claude")) return "anthropic";
  if (n.includes("eleven")) return "elevenlabs";
  if (n.includes("gemini")) return "gemini";
  if (n.includes("google ads")) return "google-ads";
  if (n.includes("meta") || n.includes("facebook")) return "meta";
  if (n.includes("gmail")) return "gmail";
  if (n.includes("slack")) return "slack";
  if (n.includes("linkedin")) return "linkedin";
  if (n.includes("stripe")) return "stripe";
  if (n.includes("google")) return "google";
  return n.replace(/\s+/g, "-");
}
