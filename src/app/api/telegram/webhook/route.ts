import { timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";

import { handleTelegramUpdate, type TelegramUpdate } from "@/lib/telegram/webhook";

export const dynamic = "force-dynamic";

function isAuthorized(request: Request, secret: string): boolean {
  const received = Buffer.from(
    request.headers.get("x-telegram-bot-api-secret-token") ?? "",
  );
  const expected = Buffer.from(secret);

  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function POST(request: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!secret) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  if (!isAuthorized(request, secret)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let update: TelegramUpdate;

  try {
    update = (await request.json()) as TelegramUpdate;
  } catch {
    return NextResponse.json({ ok: true });
  }

  // Sempre responde 200: um erro 5xx faria o Telegram repetir a mesma mensagem.
  try {
    await handleTelegramUpdate(update);
  } catch {
    console.error("telegram: erro ao processar atualizacao");
  }

  return NextResponse.json({ ok: true });
}