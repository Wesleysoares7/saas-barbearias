import { timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";

import { runReminders } from "@/lib/lembretes/run";

export const dynamic = "force-dynamic";

function isAuthorized(request: Request, secret: string): boolean {
  const received = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);

  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;

  if (!secret) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  if (!isAuthorized(request, secret)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

    const result = await runReminders(new Date(), new URL(request.url).origin);

  return NextResponse.json(result);
}