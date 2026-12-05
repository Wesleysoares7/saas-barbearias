import Link from "next/link";
import { BellRing, CalendarX, MessageCircle } from "lucide-react";

import type { getAccessContext } from "@/lib/auth/access";
import { formatDateTimeBR } from "@/lib/datetime";

type Supabase = Awaited<ReturnType<typeof getAccessContext>>["supabase"];

type Row = {
  id: string;
  cliente_nome: string;
  data_hora: string;
};

export async function AwaitingBanner({
  supabase,
  companyId,
  employeeId,
}: Readonly<{
  supabase: Supabase;
  companyId: string;
  employeeId: string | null;
}>) {
  const now = new Date();
  const since = new Date(now);

  since.setHours(since.getHours() - 48);

  let awaitingQuery = supabase
    .from("appointments")
    .select("id", { count: "exact", head: true })
    .eq("company_id", companyId)
    .eq("status", "aguardando");

  let clientCanceledQuery = supabase
    .from("appointments")
    .select("id, cliente_nome, data_hora")
    .eq("company_id", companyId)
    .not("cancelado_pelo_cliente_em", "is", null)
    .gte("cancelado_pelo_cliente_em", since.toISOString())
    .gte("data_hora", now.toISOString())
    .order("data_hora", { ascending: true })
    .limit(5);

  let toNotifyQuery = supabase
    .from("appointments")
    .select("id, cliente_nome, data_hora", { count: "exact" })
    .eq("company_id", companyId)
    .eq("status", "cancelado")
    .not("cancelado_pela_empresa_em", "is", null)
    .is("cliente_avisado_cancelamento_em", null)
    .gte("data_hora", now.toISOString())
    .order("data_hora", { ascending: true })
    .limit(5);

  if (employeeId) {
    awaitingQuery = awaitingQuery.eq("employee_id", employeeId);
    clientCanceledQuery = clientCanceledQuery.eq("employee_id", employeeId);
    toNotifyQuery = toNotifyQuery.eq("employee_id", employeeId);
  }

  const [awaitingResponse, clientCanceledResponse, toNotifyResponse] =
    await Promise.all([awaitingQuery, clientCanceledQuery, toNotifyQuery]);

  const awaitingCount = awaitingResponse.count ?? 0;
  const clientCanceled = clientCanceledResponse.error
    ? []
    : ((clientCanceledResponse.data ?? []) as Row[]);
  const toNotifyCount = toNotifyResponse.error
    ? 0
    : (toNotifyResponse.count ?? 0);

  if (
    awaitingCount === 0 &&
    clientCanceled.length === 0 &&
    toNotifyCount === 0
  ) {
    return null;
  }

  return (
    <div className="space-y-2">
      {awaitingCount > 0 ? (
        <Link
          href="/painel/agendamentos?periodo=todos"
          className="flex min-h-14 items-center gap-3 rounded-xl border border-amber-500/40 bg-amber-600/10 p-3 text-sm text-amber-200 hover:border-amber-400"
        >
          <BellRing className="size-5 shrink-0" />
          <span className="min-w-0">
            <span className="block font-semibold">
              {awaitingCount === 1
                ? "1 pedido aguardando confirmacao"
                : `${awaitingCount} pedidos aguardando confirmacao`}
            </span>
            <span className="block text-xs text-amber-200/80">
              Toque para confirmar ou recusar.
            </span>
          </span>
        </Link>
      ) : null}

      {toNotifyCount > 0 ? (
        <Link
          href="/painel/agendamentos?periodo=todos"
          className="flex min-h-14 items-center gap-3 rounded-xl border border-rose-500/40 bg-rose-600/10 p-3 text-sm text-rose-200 hover:border-rose-400"
        >
          <MessageCircle className="size-5 shrink-0" />
          <span className="min-w-0">
            <span className="block font-semibold">
              {toNotifyCount === 1
                ? "1 cliente ainda nao foi avisado do cancelamento"
                : `${toNotifyCount} clientes ainda nao foram avisados do cancelamento`}
            </span>
            <span className="block text-xs text-rose-100/80">
              Toque para avisar pelo WhatsApp.
            </span>
          </span>
        </Link>
      ) : null}

      {clientCanceled.length > 0 ? (
        <div className="rounded-xl border border-rose-500/40 bg-rose-600/10 p-3 text-sm text-rose-200">
          <p className="flex items-center gap-2 font-semibold">
            <CalendarX className="size-5 shrink-0" />
            Cancelado pelo cliente
          </p>
          <ul className="mt-2 space-y-1">
            {clientCanceled.map((item) => (
              <li key={item.id} className="text-xs text-rose-100/90">
                {item.cliente_nome} · {formatDateTimeBR(item.data_hora)}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
