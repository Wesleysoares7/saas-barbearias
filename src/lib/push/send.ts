import { sendNotification, setVapidDetails } from "web-push";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type PushPayload = {
  title: string;
  body: string;
  url?: string;
  tag?: string;
};

type SubscriptionRow = {
  id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
};

export type PushResult = {
  configured: boolean;
  sent: number;
  removed: number;
  failed: number;
};

let vapidReady = false;

export function isPushConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY &&
      process.env.VAPID_PRIVATE_KEY &&
      process.env.VAPID_SUBJECT,
  );
}

function ensureVapid(): boolean {
  if (!isPushConfigured()) {
    return false;
  }

  if (!vapidReady) {
    setVapidDetails(
      process.env.VAPID_SUBJECT as string,
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY as string,
      process.env.VAPID_PRIVATE_KEY as string,
    );
    vapidReady = true;
  }

  return true;
}

export async function sendPushToUser(
  userId: string,
  payload: PushPayload,
  options: { ttlSeconds?: number } = {},
): Promise<PushResult> {
  if (!ensureVapid()) {
    return { configured: false, sent: 0, removed: 0, failed: 0 };
  }

  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("push_subscriptions")
    .select("id, endpoint, p256dh, auth")
    .eq("user_id", userId);

  if (error) {
    console.error("push: erro ao buscar inscricoes", error.code);
    return { configured: true, sent: 0, removed: 0, failed: 0 };
  }

  const rows = (data ?? []) as SubscriptionRow[];
  const body = JSON.stringify(payload);
  const expired: string[] = [];
  let sent = 0;
  let failed = 0;

  await Promise.all(
    rows.map(async (row) => {
      try {
        await sendNotification(
          { endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } },
          body,
          {
            // Um lembrete atrasado nao serve: expira se o aparelho estiver sem sinal.
            TTL: options.ttlSeconds ?? 600,
            urgency: "high",
            timeout: 8000,
          },
        );
        sent += 1;
      } catch (sendError) {
        const status = (sendError as { statusCode?: number }).statusCode;

        if (status === 404 || status === 410) {
          expired.push(row.id);
        } else {
          failed += 1;
        }
      }
    }),
  );

  if (expired.length > 0) {
    await admin.from("push_subscriptions").delete().in("id", expired);
  }

  return { configured: true, sent, removed: expired.length, failed };
}