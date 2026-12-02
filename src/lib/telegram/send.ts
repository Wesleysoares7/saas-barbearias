import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type TelegramResult = {
  configured: boolean;
  sent: number;
  removed: number;
  failed: number;
};

type SendOutcome = "sent" | "permanent" | "failed";

export function isTelegramConfigured(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN);
}

export async function sendTelegramMessage(
  chatId: number | string,
  text: string,
): Promise<SendOutcome> {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    return "failed";
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (response.ok) {
      return "sent";
    }

    // 403: a pessoa bloqueou o bot. 400: a conversa nao existe mais.
    return response.status === 403 || response.status === 400
      ? "permanent"
      : "failed";
  } catch {
    return "failed";
  }
}

export async function sendTelegramToEmployee(
  employeeId: string,
  text: string,
): Promise<TelegramResult> {
  if (!isTelegramConfigured()) {
    return { configured: false, sent: 0, removed: 0, failed: 0 };
  }

  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("telegram_links")
    .select("id, chat_id")
    .eq("employee_id", employeeId);

  if (error) {
    console.error("telegram: erro ao buscar conexoes", error.code);
    return { configured: true, sent: 0, removed: 0, failed: 1 };
  }

  const rows = (data ?? []) as { id: string; chat_id: number | string }[];
  const outcomes = await Promise.all(
    rows.map((row) => sendTelegramMessage(row.chat_id, text)),
  );
  const expired = rows
    .filter((_, index) => outcomes[index] === "permanent")
    .map((row) => row.id);

  if (expired.length > 0) {
    await admin.from("telegram_links").delete().in("id", expired);
  }

  return {
    configured: true,
    sent: outcomes.filter((outcome) => outcome === "sent").length,
    removed: expired.length,
    failed: outcomes.filter((outcome) => outcome === "failed").length,
  };
}