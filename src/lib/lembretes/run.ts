import {
  BILLING_SELECT,
  resolveBillingState,
  type BillingRow,
} from "@/lib/billing/state";
import { sendPushToUser } from "@/lib/push/send";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const WINDOW_MINUTES = 10;
const MAX_PER_RUN = 50;
const KEEP_DAYS = 30;

type AppointmentRow = {
  id: string;
  company_id: string;
  employee_id: string;
  service_id: string;
  cliente_nome: string;
  data_hora: string;
};

export type ReminderRunResult = {
  checked: number;
  notified: number;
  skipped: number;
};

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(date);
}

export async function runReminders(
  now: Date = new Date(),
): Promise<ReminderRunResult> {
  const admin = createSupabaseAdminClient();
  const limit = new Date(now.getTime() + WINDOW_MINUTES * 60000);

  const { data, error } = await admin
    .from("appointments")
    .select("id, company_id, employee_id, service_id, cliente_nome, data_hora")
    .eq("status", "agendado")
    .gt("data_hora", now.toISOString())
    .lte("data_hora", limit.toISOString())
    .order("data_hora", { ascending: true })
    .limit(MAX_PER_RUN);

  if (error) {
    console.error("lembretes: erro ao buscar atendimentos", error.code);
    return { checked: 0, notified: 0, skipped: 0 };
  }

  const appointments = (data ?? []) as AppointmentRow[];

  if (appointments.length === 0) {
    return { checked: 0, notified: 0, skipped: 0 };
  }

  const unique = (values: string[]) => [...new Set(values)];

  const [companiesResponse, employeesResponse, servicesResponse] =
    await Promise.all([
      admin
        .from("companies")
        .select(`id, ${BILLING_SELECT}`)
        .in("id", unique(appointments.map((item) => item.company_id))),
      admin
        .from("employees")
        .select("id, user_id")
        .in("id", unique(appointments.map((item) => item.employee_id))),
      admin
        .from("services")
        .select("id, nome")
        .in("id", unique(appointments.map((item) => item.service_id))),
    ]);

  if (companiesResponse.error || employeesResponse.error || servicesResponse.error) {
    console.error("lembretes: erro ao buscar dados relacionados");
    return { checked: appointments.length, notified: 0, skipped: appointments.length };
  }

  const companies = new Map(
    ((companiesResponse.data ?? []) as unknown as (BillingRow & { id: string })[]).map(
      (row) => [row.id, row],
    ),
  );
  const employees = new Map(
    ((employeesResponse.data ?? []) as { id: string; user_id: string | null }[]).map(
      (row) => [row.id, row],
    ),
  );
  const services = new Map(
    ((servicesResponse.data ?? []) as { id: string; nome: string }[]).map((row) => [
      row.id,
      row.nome,
    ]),
  );

  let notified = 0;
  let skipped = 0;

  for (const appointment of appointments) {
    const company = companies.get(appointment.company_id);
    const userId = employees.get(appointment.employee_id)?.user_id;

    if (!company || !userId) {
      skipped += 1;
      continue;
    }

    const billing = resolveBillingState(company);

    if (billing.blocked || billing.limited) {
      skipped += 1;
      continue;
    }

    const start = new Date(appointment.data_hora);
    // O horario entra na chave: se o atendimento for remarcado, avisa de novo.
    const kind = `push_10min@${start.toISOString()}`;

    // "Reserva" o aviso: so quem conseguir inserir a linha envia (sem duplicar).
    const { error: claimError } = await admin
      .from("appointment_reminders")
      .insert({ appointment_id: appointment.id, kind });

    if (claimError) {
      if (claimError.code !== "23505") {
        console.error("lembretes: erro ao reservar aviso", claimError.code);
      }

      skipped += 1;
      continue;
    }

    const minutes = Math.max(
      1,
      Math.ceil((start.getTime() - now.getTime()) / 60000),
    );
    const serviceName = services.get(appointment.service_id) ?? "Atendimento";

    const result = await sendPushToUser(
      userId,
      {
        title: `Atendimento em ${minutes} min`,
        body: `${appointment.cliente_nome} · ${serviceName} · ${formatTime(start)}`,
        url: "/painel/agendamentos",
        tag: `lembrete-${appointment.id}`,
      },
      { ttlSeconds: 600 },
    );

    // Falha temporaria (ou chaves nao configuradas): libera para tentar de novo.
    if (!result.configured || (result.sent === 0 && result.failed > 0)) {
      await admin
        .from("appointment_reminders")
        .delete()
        .eq("appointment_id", appointment.id)
        .eq("kind", kind);
      skipped += 1;
      continue;
    }

    await admin
      .from("appointment_reminders")
      .update({ sent_count: result.sent })
      .eq("appointment_id", appointment.id)
      .eq("kind", kind);

    if (result.sent > 0) {
      notified += 1;
    } else {
      skipped += 1;
    }
  }

  // Limpeza: registros antigos nao servem mais.
  const cutoff = new Date(now);

  cutoff.setDate(cutoff.getDate() - KEEP_DAYS);
  await admin
    .from("appointment_reminders")
    .delete()
    .lt("created_at", cutoff.toISOString());

  return { checked: appointments.length, notified, skipped };
}