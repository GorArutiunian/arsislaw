import { NextResponse } from "next/server";
import { recommend } from "@/lib/recommend";
import { DEFAULT_PROFILE, type Profile } from "@/lib/profile";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Profile>;
    const profile: Profile = { ...DEFAULT_PROFILE, ...body };
    // simulate model latency for realism
    const result = recommend(profile);
    return NextResponse.json({ ok: true, result });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
