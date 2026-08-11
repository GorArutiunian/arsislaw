export type ModelTier = "flagship" | "fast" | "open" | "voice";

export type AIModel = {
  id: string;
  provider: string;
  name: string; // includes version, e.g. "Claude Opus 4.5"
  tier: ModelTier;
  strengths: string[];
  /** 1–5, higher = faster */
  speed: number;
  /** 1–5, higher = more expensive */
  cost: number;
  contextK: number;
  blurb: string;
  color: string;
};

export const MODEL_CATALOG: AIModel[] = [
  {
    id: "claude-flagship",
    provider: "Anthropic",
    name: "Claude Opus 4.5",
    tier: "flagship",
    strengths: ["Reasoning", "Nuanced tone", "Long context"],
    speed: 3,
    cost: 5,
    contextK: 200,
    blurb: "Top-tier reasoning and the most natural, on-brand writing.",
    color: "#d97757",
  },
  {
    id: "claude-fast",
    provider: "Anthropic",
    name: "Claude Haiku 4.5",
    tier: "fast",
    strengths: ["Speed", "Cost", "High volume"],
    speed: 5,
    cost: 2,
    contextK: 200,
    blurb: "Fast and economical for high-volume messaging.",
    color: "#d97757",
  },
  {
    id: "gpt-flagship",
    provider: "OpenAI",
    name: "GPT-4o",
    tier: "flagship",
    strengths: ["Reasoning", "Tool use", "Structured output"],
    speed: 4,
    cost: 4,
    contextK: 128,
    blurb: "Strong general intelligence with excellent structured output and tools.",
    color: "#10a37f",
  },
  {
    id: "gpt-fast",
    provider: "OpenAI",
    name: "GPT-4o mini",
    tier: "fast",
    strengths: ["Speed", "Cost", "Classification"],
    speed: 5,
    cost: 2,
    contextK: 128,
    blurb: "Snappy and cheap — ideal for scoring, routing and scheduling.",
    color: "#10a37f",
  },
  {
    id: "gemini-flagship",
    provider: "Google",
    name: "Gemini 2.5 Pro",
    tier: "flagship",
    strengths: ["Multimodal", "Long context", "Research"],
    speed: 4,
    cost: 4,
    contextK: 1000,
    blurb: "Huge context window — great for research, docs and deep analysis.",
    color: "#4285f4",
  },
  {
    id: "gemini-fast",
    provider: "Google",
    name: "Gemini 2.5 Flash",
    tier: "fast",
    strengths: ["Speed", "Multimodal", "Cost"],
    speed: 5,
    cost: 1,
    contextK: 1000,
    blurb: "Blazing fast multimodal model at a very low cost.",
    color: "#4285f4",
  },
  {
    id: "mistral-open",
    provider: "Mistral",
    name: "Mistral Large 2",
    tier: "open",
    strengths: ["Multilingual", "EU markets", "Efficiency"],
    speed: 4,
    cost: 2,
    contextK: 128,
    blurb: "Excellent multilingual performance — strong for EU / CIS markets.",
    color: "#ff7000",
  },
  {
    id: "elevenlabs-voice",
    provider: "ElevenLabs",
    name: "ElevenLabs Flash v2.5",
    tier: "voice",
    strengths: ["Low latency", "Natural speech", "Emotions"],
    speed: 5,
    cost: 4,
    contextK: 32,
    blurb: "Ultra-realistic voice with sub-1s latency for live phone conversations.",
    color: "#e0e0e0",
  },
];

export const MODEL_MAP: Record<string, AIModel> = Object.fromEntries(
  MODEL_CATALOG.map((m) => [m.id, m])
);

export function getModel(id: string): AIModel {
  return MODEL_MAP[id] ?? MODEL_CATALOG[0];
}

export const TIER_LABELS: Record<ModelTier, string> = {
  flagship: "Flagship",
  fast: "Fast & cheap",
  open: "Open weights",
  voice: "Voice",
};
