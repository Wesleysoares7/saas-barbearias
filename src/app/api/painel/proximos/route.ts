import { NextResponse } from "next/server";

import { getAccessContext, isAdmin } from "@/lib/auth/access";

export const dynamic = "force-dynamic";

const LOOKAHEAD_HOURS = 3;
const MAX_ITEMS = 30;

type AppointmentRow = {
  id: string;
  cliente_nome: string;
  data_hora: string;
  service_id: string;
  employee_id: string;
};

export async function GET() {
  const now = new Date();
  const headers = { "Cache-Control": "no-store" };
  const empty = () =>
    NextResponse.json({ items: [], serverNow: now.toISOString() }, { headers });

  // Sem acesso (conta limitada, suspensa ou sem sessao): nao ha alertas.
  const { supabase, companyId, role, employeeId, supportMode } =
    await getAccessContext();

  if (!companyId || !role || supportMode) {
    return empty();
  }

  const admin = isAdmin(role);

  if (!admin && !employeeId) {
    return empty();
  }

  const limit = new Date(now);

  limit.setHours(limit.getHours() + LOOKAHEAD_HOURS);

  let query = supabase
    .from("appointments")
    .select("id, cliente_nome, data_hora, service_id, employee_id")
    .eq("company_id", companyId)
    .eq("status", "agendado")
    .gte("data_hora", now.toISOString())
    .lte("data_hora", limit.toISOString())
    .order("data_hora", { ascending: true })
    .limit(MAX_ITEMS);

  if (!admin && employeeId) {
    query = query.eq("employee_id", employeeId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("alertas: erro ao buscar atendimentos", error.code);
    return empty();
  }

  const appointments = (data ?? []) as AppointmentRow[];

  if (appointments.length === 0) {
    return empty();
  }

  const unique = (values: string[]) => [...new Set(values)];

  const [servicesResponse, employeesResponse] = await Promise.all([
    supabase
      .from("services")
      .select("id, nome")
      .in("id", unique(appointments.map((item) => item.service_id))),
    supabase
      .from("employees")
      .select("id, nome")
      .in("id", unique(appointments.map((item) => item.employee_id))),
  ]);

  const services = new Map(
    ((servicesResponse.data ?? []) as { id: string; nome: string }[]).map((row) => [
      row.id,
      row.nome,
    ]),
  );
  const employees = new Map(
    ((employeesResponse.data ?? []) as { id: string; nome: string }[]).map((row) => [
      row.id,
      row.nome,
    ]),
  );

  return NextResponse.json(
    {
      serverNow: now.toISOString(),
      items: appointments.map((item) => ({
        id: item.id,
        startIso: item.data_hora,
        cliente: item.cliente_nome,
        servico: services.get(item.service_id) ?? "Atendimento",
        funcionario: employees.get(item.employee_id) ?? "",
      })),
    },
    { headers: { "Cache-Control": "private, max-age=30" } },
  );
}