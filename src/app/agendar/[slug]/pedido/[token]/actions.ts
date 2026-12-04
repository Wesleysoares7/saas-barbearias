"use server";

import { revalidatePath } from "next/cache";

import {
  decideCancel,
  describeCancelNotice,
} from "@/lib/agendamento-publico/cancel-policy";
import { UUID_PATTERN } from "@/lib/agendamento-publico/data";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type CancelState = {
  success: boolean;
  message: string;
};

function readText(formData: FormData, key: string): string {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

export async function cancelPublicBookingAction(
  _prevState: CancelState,
  formData: FormData,
): Promise<CancelState> {
  const slug = readText(formData, "slug");
  const token = readText(formData, "token");

  if (!/^[a-z0-9-]{3,40}$/.test(slug) || !UUID_PATTERN.test(token)) {
    return { success: false, message: "Pedido inválido." };
  }

  const admin = createSupabaseAdminClient();

  const { data: companyData } = await admin
    .from("companies")
    .select("id, agendamento_cancelamento_min")
    .eq("slug", slug)
    .maybeSingle();

  if (!companyData) {
    return { success: false, message: "Pedido inválido." };
  }

  const company = companyData as {
    id: string;
    agendamento_cancelamento_min: number | null;
  };
  const cancelMin = company.agendamento_cancelamento_min ?? 120;

  const { data: appointmentData, error: readError } = await admin
    .from("appointments")
    .select("id, status, data_hora")
    .eq("public_token", token)
    .eq("company_id", company.id)
    .maybeSingle();

  if (readError || !appointmentData) {
    return { success: false, message: "Pedido inválido." };
  }

  const appointment = appointmentData as {
    id: string;
    status: string;
    data_hora: string;
  };
  const now = new Date();
  const decision = decideCancel(
    appointment.status,
    new Date(appointment.data_hora).getTime(),
    now.getTime(),
    cancelMin,
  );

  if (decision.reason === "too_late") {
    return {
      success: false,
      message: `O cancelamento online é permitido ${describeCancelNotice(
        cancelMin,
      )}. Para cancelar agora, fale diretamente com a barbearia.`,
    };
  }

  if (!decision.allowed) {
    return {
      success: false,
      message:
        "Este pedido não pode mais ser cancelado. Fale diretamente com a barbearia.",
    };
  }

  const { data: updated, error } = await admin
    .from("appointments")
    .update({
      status: "cancelado",
      cancelado_pelo_cliente_em: now.toISOString(),
    })
    .eq("id", appointment.id)
    .eq("company_id", company.id)
    // Garante que nada mudou desde a leitura (ex.: foi confirmado agora).
    .eq("status", appointment.status)
    .gt("data_hora", now.toISOString())
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("agendar: erro ao cancelar", error.code, error.message);

    return {
      success: false,
      message: "Não foi possível cancelar. Tente novamente.",
    };
  }

  if (!updated) {
    return {
      success: false,
      message:
        "A situação do pedido mudou. Atualize a página e tente de novo.",
    };
  }

  revalidatePath(`/agendar/${slug}/pedido/${token}`);

  return { success: true, message: "Pedido cancelado." };
}