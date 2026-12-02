import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { LINK_CODE_PATTERN, hashLinkCode } from "@/lib/telegram/link-code";
import { sendTelegramMessage } from "@/lib/telegram/send";

export type TelegramUpdate = {
  message?: {
    text?: string;
    chat?: { id?: number; type?: string };
    from?: { first_name?: string };
  };
  my_chat_member?: {
    chat?: { id?: number };
    new_chat_member?: { status?: string };
  };
};

type Admin = ReturnType<typeof createSupabaseAdminClient>;

const HELP_TEXT =
  "Este é o bot de lembretes do SuaVez. Para conectar, abra o painel → Aplicativo → Avisos por Telegram e toque em “Conectar Telegram”. Para parar de receber avisos, envie /parar.";

async function unlinkChat(admin: Admin, chatId: number): Promise<void> {
  await admin.from("telegram_links").delete().eq("chat_id", chatId);
}

async function linkChat(
  admin: Admin,
  chatId: number,
  code: string,
  firstName: string | undefined,
): Promise<string> {
  // Troca atomica: apaga o codigo (uso unico) so se ainda estiver valido.
  const { data } = await admin
    .from("telegram_link_codes")
    .delete()
    .eq("code_hash", hashLinkCode(code))
    .gt("expires_at", new Date().toISOString())
    .select("company_id, employee_id")
    .maybeSingle();

  if (!data) {
    return "Este link expirou ou já foi usado. Gere um novo no painel (Aplicativo → Avisos por Telegram).";
  }

  const row = data as { company_id: string; employee_id: string };

  const { error } = await admin.from("telegram_links").upsert(
    {
      company_id: row.company_id,
      employee_id: row.employee_id,
      chat_id: chatId,
      telegram_name: firstName?.slice(0, 80) ?? null,
    },
    { onConflict: "chat_id,employee_id" },
  );

  if (error) {
    console.error("telegram: erro ao conectar", error.code);
    return "Não foi possível conectar agora. Gere um novo link e tente de novo.";
  }

  const { data: employee } = await admin
    .from("employees")
    .select("nome")
    .eq("id", row.employee_id)
    .maybeSingle();
  const name = (employee as { nome: string } | null)?.nome;

  return `Conectado${name ? ` como ${name}` : ""}! Você vai receber aqui um aviso 10 minutos antes de cada atendimento confirmado. Para parar, envie /parar.`;
}

export async function handleTelegramUpdate(update: TelegramUpdate): Promise<void> {
  const admin = createSupabaseAdminClient();

  // A pessoa bloqueou (ou saiu do) bot: remove a conexao.
  const memberChatId = update.my_chat_member?.chat?.id;

  if (typeof memberChatId === "number") {
    const status = update.my_chat_member?.new_chat_member?.status;

    if (status === "kicked" || status === "left") {
      await unlinkChat(admin, memberChatId);
    }

    return;
  }

  const message = update.message;
  const chatId = message?.chat?.id;
  const text = message?.text?.trim();

  if (typeof chatId !== "number" || !text || message?.chat?.type !== "private") {
    return;
  }

  const [rawCommand = "", argument = ""] = text.split(/\s+/);
  const command = rawCommand.split("@")[0].toLowerCase();
  let reply = HELP_TEXT;

  if (command === "/start" && LINK_CODE_PATTERN.test(argument)) {
    reply = await linkChat(admin, chatId, argument, message.from?.first_name);
  } else if (command === "/parar" || command === "/stop") {
    await unlinkChat(admin, chatId);
    reply =
      "Pronto! Você não receberá mais avisos neste Telegram. Para voltar, gere um novo link no painel.";
  }

  await sendTelegramMessage(chatId, reply);
}