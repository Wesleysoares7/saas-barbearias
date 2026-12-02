"use server";

import { revalidatePath } from "next/cache";

import { getAccessContext, isAdmin } from "@/lib/auth/access";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  LINK_CODE_TTL_MINUTES,
  generateLinkCode,
} from "@/lib/telegram/link-code";
import { isTelegramConfigured, sendTelegramToEmployee } from "@/lib/telegram/send";

type ActionResult = {
  success: boolean;
  message: string;
};

type LinkResult = ActionResult & { url?: string };

const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TEST_THROTTLE_SECONDS = 30;

// Administrador gerencia qualquer funcionario; os demais, so o proprio.
async function resolveScope(employeeId: string) {
  const scope = await getAccessContext({ allowLimited: true });

  if (!scope.companyId || !scope.userId || !scope.role) {
    return {
      ok: false as const,
      message: scope.errorMessage ?? "Nao foi possivel identificar seu usuario.",
    };
  }

  if (scope.supportMode) {
    return { ok: false as const, message: "Indisponivel no modo suporte." };
  }

  if (!UUID.test(employeeId)) {
    return { ok: false as const, message: "Funcionario invalido." };
  }

  if (!isAdmin(scope.role) && scope.employeeId !== employeeId) {
    return {
      ok: false as const,
      message: "Voce so pode conectar o seu proprio Telegram.",
    };
  }

  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("employees")
    .select("id")
    .eq("id", employeeId)
    .eq("company_id", scope.companyId)
    .maybeSingle();

  if (!data) {
    return { ok: false as const, message: "Funcionario nao encontrado." };
  }

  return {
    ok: true as const,
    admin,
    companyId: scope.companyId,
    userId: scope.userId,
  };
}

export async function createTelegramLinkAction(
  employeeId: string,
): Promise<LinkResult> {
  const username = (process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME ?? "").replace(
    /^@/,
    "",
  );

  if (!username || !isTelegramConfigured()) {
    return {
      success: false,
      message: "O Telegram ainda nao foi configurado no servidor.",
    };
  }

  const scope = await resolveScope(employeeId);

  if (!scope.ok) {
    return { success: false, message: scope.message };
  }

  const { code, hash } = generateLinkCode();
  const expires = new Date();

  expires.setMinutes(expires.getMinutes() + LINK_CODE_TTL_MINUTES);

  // Um link ativo por funcionario; aproveita para limpar os expirados.
  await scope.admin.from("telegram_link_codes").delete().eq("employee_id", employeeId);
  await scope.admin
    .from("telegram_link_codes")
    .delete()
    .lt("expires_at", new Date().toISOString());

  const { error } = await scope.admin.from("telegram_link_codes").insert({
    code_hash: hash,
    company_id: scope.companyId,
    employee_id: employeeId,
    created_by: scope.userId,
    expires_at: expires.toISOString(),
  });

  if (error) {
    console.error("telegram: erro ao criar link", error.code);
    return { success: false, message: "Nao foi possivel gerar o link agora." };
  }

  return {
    success: true,
    message: `Link valido por ${LINK_CODE_TTL_MINUTES} minutos. Abra no celular e toque em Iniciar.`,
    url: `https://t.me/${username}?start=${code}`,
  };
}

export async function disconnectTelegramAction(
  linkId: string,
): Promise<ActionResult> {
  if (!UUID.test(linkId)) {
    return { success: false, message: "Conexao invalida." };
  }

  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("telegram_links")
    .select("employee_id")
    .eq("id", linkId)
    .maybeSingle();

  const employeeId = (data as { employee_id: string } | null)?.employee_id;

  if (!employeeId) {
    return { success: false, message: "Conexao nao encontrada." };
  }

  const scope = await resolveScope(employeeId);

  if (!scope.ok) {
    return { success: false, message: scope.message };
  }

  const { error } = await admin.from("telegram_links").delete().eq("id", linkId);

  if (error) {
    return { success: false, message: "Nao foi possivel desconectar agora." };
  }

  revalidatePath("/painel/aplicativo");

  return { success: true, message: "Telegram desconectado." };
}

export async function sendTelegramTestAction(
  employeeId: string,
): Promise<ActionResult> {
  const scope = await resolveScope(employeeId);

  if (!scope.ok) {
    return { success: false, message: scope.message };
  }

  const { data, error } = await scope.admin
    .from("telegram_links")
    .select("last_test_at")
    .eq("employee_id", employeeId);

  if (error) {
    return { success: false, message: "Nao foi possivel enviar o teste agora." };
  }

  const rows = (data ?? []) as { last_test_at: string | null }[];

  if (rows.length === 0) {
    return { success: false, message: "Nenhum Telegram conectado." };
  }

  const limit = new Date();

  limit.setSeconds(limit.getSeconds() - TEST_THROTTLE_SECONDS);

  if (rows.some((row) => row.last_test_at && new Date(row.last_test_at) > limit)) {
    return {
      success: false,
      message: "Aguarde alguns segundos para enviar outro teste.",
    };
  }

  await scope.admin
    .from("telegram_links")
    .update({ last_test_at: new Date().toISOString() })
    .eq("employee_id", employeeId);

  const result = await sendTelegramToEmployee(
    employeeId,
    "✅ Teste do SuaVez: os avisos por Telegram estão funcionando.",
  );

  if (!result.configured) {
    return { success: false, message: "O Telegram ainda nao foi configurado." };
  }

  if (result.sent === 0) {
    return {
      success: false,
      message:
        result.removed > 0
          ? "Esse Telegram nao esta mais conectado. Conecte de novo."
          : "Nao foi possivel entregar o teste agora. Tente novamente.",
    };
  }

  return { success: true, message: "Teste enviado. Confira o seu Telegram." };
}