import { NextResponse } from "next/server";
import { buildSnapshot, buildActivity } from "@/lib/business";
import { DEFAULT_PROFILE, type Profile } from "@/lib/profile";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Profile>;
    const profile: Profile = { ...DEFAULT_PROFILE, ...body };
    return NextResponse.json({
      ok: true,
      snapshot: buildSnapshot(profile),
      activity: buildActivity(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
