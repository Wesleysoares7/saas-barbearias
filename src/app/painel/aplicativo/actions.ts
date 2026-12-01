"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { getAccessContext } from "@/lib/auth/access";
import { isAllowedPushEndpoint } from "@/lib/push/endpoint";
import { isPushConfigured, sendPushToUser } from "@/lib/push/send";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type ActionResult = {
  success: boolean;
  message: string;
};

type SubscriptionInput =
  | {
      endpoint?: string | null;
      keys?: { p256dh?: string; auth?: string } | null;
    }
  | null
  | undefined;

const KEY_PATTERN = /^[A-Za-z0-9_-]{16,200}$/;
const MAX_DEVICES_PER_USER = 5;
const TEST_THROTTLE_SECONDS = 30;

async function getUserScope() {
  const scope = await getAccessContext({ allowLimited: true });

  if (!scope.companyId || !scope.userId) {
    return {
      ok: false as const,
      message: scope.errorMessage ?? "Nao foi possivel identificar seu usuario.",
    };
  }

  if (scope.supportMode) {
    return {
      ok: false as const,
      message: "Os avisos nao podem ser ativados no modo suporte.",
    };
  }

  return { ok: true as const, companyId: scope.companyId, userId: scope.userId };
}

export async function savePushSubscriptionAction(
  input: SubscriptionInput,
): Promise<ActionResult> {
  const scope = await getUserScope();

  if (!scope.ok) {
    return { success: false, message: scope.message };
  }

  if (!isPushConfigured()) {
    return {
      success: false,
      message: "Os avisos ainda nao foram configurados no servidor.",
    };
  }

  const endpoint = typeof input?.endpoint === "string" ? input.endpoint : "";
  const p256dh = typeof input?.keys?.p256dh === "string" ? input.keys.p256dh : "";
  const auth = typeof input?.keys?.auth === "string" ? input.keys.auth : "";

  if (!isAllowedPushEndpoint(endpoint) || !KEY_PATTERN.test(p256dh) || !KEY_PATTERN.test(auth)) {
    return {
      success: false,
      message: "Este navegador nao e compativel com os avisos.",
    };
  }

  const admin = createSupabaseAdminClient();

  const { count, error: countError } = await admin
    .from("push_subscriptions")
    .select("id", { count: "exact", head: true })
    .eq("user_id", scope.userId)
    .neq("endpoint", endpoint);

  if (countError) {
    console.error("push: erro ao contar aparelhos", countError.code);
    return { success: false, message: "Nao foi possivel ativar os avisos agora." };
  }

  if ((count ?? 0) >= MAX_DEVICES_PER_USER) {
    return {
      success: false,
      message: `Voce ja tem ${MAX_DEVICES_PER_USER} aparelhos com avisos ativos. Desative em algum deles para ativar neste.`,
    };
  }

  const userAgent = (await headers()).get("user-agent")?.slice(0, 300) ?? null;

  // O mesmo aparelho passa a pertencer a quem ativou por ultimo.
  const { error } = await admin.from("push_subscriptions").upsert(
    {
      company_id: scope.companyId,
      user_id: scope.userId,
      endpoint,
      p256dh,
      auth,
      user_agent: userAgent,
    },
    { onConflict: "endpoint" },
  );

  if (error) {
    console.error("push: erro ao salvar inscricao", error.code, error.message);
    return { success: false, message: "Nao foi possivel ativar os avisos agora." };
  }

  revalidatePath("/painel/aplicativo");

  return { success: true, message: "Avisos ativados neste aparelho." };
}

export async function removePushSubscriptionAction(
  endpoint: string,
): Promise<ActionResult> {
  const scope = await getUserScope();

  if (!scope.ok) {
    return { success: false, message: scope.message };
  }

  if (typeof endpoint !== "string" || endpoint.length > 2048) {
    return { success: false, message: "Aparelho invalido." };
  }

  const admin = createSupabaseAdminClient();
  const { error } = await admin
    .from("push_subscriptions")
    .delete()
    .eq("endpoint", endpoint)
    .eq("user_id", scope.userId);

  if (error) {
    console.error("push: erro ao remover inscricao", error.code);
    return { success: false, message: "Nao foi possivel desativar agora." };
  }

  revalidatePath("/painel/aplicativo");

  return { success: true, message: "Avisos desativados neste aparelho." };
}

export async function sendTestPushAction(): Promise<ActionResult> {
  const scope = await getUserScope();

  if (!scope.ok) {
    return { success: false, message: scope.message };
  }

  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("push_subscriptions")
    .select("last_test_at")
    .eq("user_id", scope.userId);

  if (error) {
    return { success: false, message: "Nao foi possivel enviar o teste agora." };
  }

  const rows = (data ?? []) as { last_test_at: string | null }[];

  if (rows.length === 0) {
    return {
      success: false,
      message: "Nenhum aparelho com avisos ativos. Ative os avisos primeiro.",
    };
  }

  const limit = new Date();

  limit.setSeconds(limit.getSeconds() - TEST_THROTTLE_SECONDS);

  if (rows.some((row) => row.last_test_at && new Date(row.last_test_at) > limit)) {
    return {
      success: false,
      message: "Aguarde alguns segundos para enviar outro teste.",
    };
  }

  await admin
    .from("push_subscriptions")
    .update({ last_test_at: new Date().toISOString() })
    .eq("user_id", scope.userId);

  const result = await sendPushToUser(
    scope.userId,
    {
      title: "SuaVez",
      body: "Aviso de teste: está tudo certo por aqui.",
      url: "/painel/aplicativo",
      tag: "teste",
    },
    { ttlSeconds: 60 },
  );

  if (!result.configured) {
    return {
      success: false,
      message: "Os avisos ainda nao foram configurados no servidor.",
    };
  }

  if (result.sent === 0) {
    return {
      success: false,
      message:
        result.removed > 0
          ? "Este aparelho nao esta mais registrado. Ative os avisos de novo."
          : "Nao foi possivel entregar o aviso agora. Tente novamente.",
    };
  }

  return {
    success: true,
    message: "Aviso de teste enviado. Se nao aparecer, confira as permissoes de notificacao do aparelho.",
  };
}
