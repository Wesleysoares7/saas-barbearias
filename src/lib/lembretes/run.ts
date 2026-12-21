import {
  BILLING_SELECT,
  resolveBillingState,
  type BillingRow,
} from "@/lib/billing/state";
import { sendPushToUser } from "@/lib/push/send";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sendTelegramToEmployee } from "@/lib/telegram/send";

const WINDOW_MINUTES = 10;
const MAX_PER_RUN = 50;
const KEEP_DAYS = 30;

type Admin = ReturnType<typeof createSupabaseAdminClient>;

type AppointmentRow = {
  id: string;
  company_id: string;
  employee_id: string;
  service_id: string;
  cliente_nome: string;
  data_hora: string;
};

type ChannelResult = { configured: boolean; sent: number; failed: number };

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

async function claimReminder(
  admin: Admin,
  appointmentId: string,
  kind: string,
): Promise<boolean> {
  const { error } = await admin
    .from("appointment_reminders")
    .insert({ appointment_id: appointmentId, kind });

  if (!error) {
    return true;
  }

  // 23505 = ja reservado/enviado por outra execucao.
  if (error.code !== "23505") {
    console.error("lembretes: erro ao reservar aviso", error.code);
  }

  return false;
}

async function releaseReminder(
  admin: Admin,
  appointmentId: string,
  kind: string,
): Promise<void> {
  await admin
    .from("appointment_reminders")
    .delete()
    .eq("appointment_id", appointmentId)
    .eq("kind", kind);
}

// Reserva, envia e (se deu certo) registra. Falha temporaria libera para tentar de novo.
async function deliverOnce(
  admin: Admin,
  appointmentId: string,
  kind: string,
  send: () => Promise<ChannelResult>,
): Promise<boolean> {
  if (!(await claimReminder(admin, appointmentId, kind))) {
    return false;
  }

  const result = await send();

  if (!result.configured || (result.sent === 0 && result.failed > 0)) {
    await releaseReminder(admin, appointmentId, kind);
    return false;
  }

  await admin
    .from("appointment_reminders")
    .update({ sent_count: result.sent })
    .eq("appointment_id", appointmentId)
    .eq("kind", kind);

  return result.sent > 0;
}

async function loadReachable(
  admin: Admin,
  userIds: string[],
  employeeIds: string[],
): Promise<{ pushUsers: Set<string>; telegramEmployees: Set<string> }> {
  const [pushResponse, telegramResponse] = await Promise.all([
    admin.from("push_subscriptions").select("user_id").in("user_id", userIds),
    admin.from("telegram_links").select("employee_id").in("employee_id", employeeIds),
  ]);

  if (pushResponse.error || telegramResponse.error) {
    console.error("lembretes: erro ao buscar canais");
  }

  return {
    pushUsers: new Set(
      ((pushResponse.data ?? []) as { user_id: string }[]).map((row) => row.user_id),
    ),
    telegramEmployees: new Set(
      ((telegramResponse.data ?? []) as { employee_id: string }[]).map(
        (row) => row.employee_id,
      ),
    ),
  };
}

async function notifyAppointment(params: {
  admin: Admin;
  appointment: AppointmentRow;
  userId: string | null;
  serviceName: string;
  hasPush: boolean;
  hasTelegram: boolean;
  now: Date;
  origin: string;
}): Promise<boolean> {
  const { admin, appointment, userId, serviceName, hasPush, hasTelegram, now, origin } =
    params;
  const start = new Date(appointment.data_hora);
  const startIso = start.toISOString();
  const minutes = Math.max(
    1,
    Math.ceil((start.getTime() - now.getTime()) / 60000),
  );
  const title = `Atendimento em ${minutes} min`;
  const body = `${appointment.cliente_nome} · ${serviceName} · ${formatTime(start)}`;
  const link = origin ? `\n${origin}/painel/agendamentos` : "";
  const delivered: boolean[] = [];

  // O horario entra na chave: se o atendimento for remarcado, avisa de novo.
  if (userId && hasPush) {
    delivered.push(
      await deliverOnce(admin, appointment.id, `push_10min@${startIso}`, () =>
        sendPushToUser(
          userId,
          {
            title,
            body,
            url: "/painel/agendamentos",
            tag: `lembrete-${appointment.id}`,
          },
          { ttlSeconds: 600 },
        ),
      ),
    );
  }

  if (hasTelegram) {
    delivered.push(
      await deliverOnce(admin, appointment.id, `telegram_10min@${startIso}`, () =>
        sendTelegramToEmployee(appointment.employee_id, `⏰ ${title}\n${body}${link}`),
      ),
    );
  }

  return delivered.includes(true);
}

export async function runReminders(
  now: Date = new Date(),
  origin = "",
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
  const employeeIds = unique(appointments.map((item) => item.employee_id));

  const [companiesResponse, employeesResponse, servicesResponse] =
    await Promise.all([
      admin
        .from("companies")
        .select(`id, ${BILLING_SELECT}`)
        .in("id", unique(appointments.map((item) => item.company_id))),
      admin.from("employees").select("id, user_id").in("id", employeeIds),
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
      (row) => [row.id, row.user_id],
    ),
  );
  const services = new Map(
    ((servicesResponse.data ?? []) as { id: string; nome: string }[]).map((row) => [
      row.id,
      row.nome,
    ]),
  );

  const userIds = [...employees.values()].filter(
    (value): value is string => typeof value === "string",
  );
  const { pushUsers, telegramEmployees } = await loadReachable(
    admin,
    userIds,
    employeeIds,
  );

  let notified = 0;
  let skipped = 0;

  const BATCH_SIZE = 5;
  for (let i = 0; i < appointments.length; i += BATCH_SIZE) {
    const batch = appointments.slice(i, i + BATCH_SIZE);
    const results = await Promise.allSettled(
      batch.map(async (appointment) => {
        const company = companies.get(appointment.company_id);
        const billing = company ? resolveBillingState(company) : null;

        if (!billing || billing.blocked || billing.limited) {
          return { delivered: false, type: "skipped" };
        }

        const userId = employees.get(appointment.employee_id) ?? null;
        const delivered = await notifyAppointment({
          admin,
          appointment,
          userId,
          serviceName: services.get(appointment.service_id) ?? "Atendimento",
          hasPush: userId !== null && pushUsers.has(userId),
          hasTelegram: telegramEmployees.has(appointment.employee_id),
          now,
          origin,
        });

        return { delivered, type: delivered ? "notified" : "skipped" };
      }),
    );

    results.forEach((result) => {
      if (result.status === "fulfilled") {
        if (result.value.type === "notified") {
          notified += 1;
        } else {
          skipped += 1;
        }
      } else {
        skipped += 1;
      }
    });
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