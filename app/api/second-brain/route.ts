import { NextResponse } from "next/server";
import { askBrain } from "@/lib/brain";
import { DEFAULT_PROFILE, type Profile } from "@/lib/profile";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      question?: string;
      profile?: Partial<Profile>;
    };
    const profile: Profile = { ...DEFAULT_PROFILE, ...(body.profile ?? {}) };
    const answer = askBrain(body.question ?? "", profile);
    return NextResponse.json({ ok: true, answer });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
