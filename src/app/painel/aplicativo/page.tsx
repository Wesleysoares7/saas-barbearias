import { Smartphone } from "lucide-react";
import { redirect } from "next/navigation";
import { AlertSoundToggle } from "@/components/pwa/alert-sound-toggle";
import { PageHeader } from "@/components/painel/ui/page-header";
import { Panel } from "@/components/painel/ui/panel";
import { InstallAppCard } from "@/components/pwa/install-app-card";
import { PushToggle } from "@/components/pwa/push-toggle";
import {
  TelegramPanel,
  type TelegramEmployeeRow,
} from "@/components/pwa/telegram-panel";
import { getAccessContext, isAdmin } from "@/lib/auth/access";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

async function loadTelegramRows(
  companyId: string,
  adminUser: boolean,
  ownEmployeeId: string | null,
): Promise<TelegramEmployeeRow[]> {
  if (!adminUser && !ownEmployeeId) {
    return [];
  }

  const admin = createSupabaseAdminClient();
  let employeesQuery = admin
    .from("employees")
    .select("id, nome")
    .eq("company_id", companyId)
    .eq("ativo", true)
    .order("nome");

  if (!adminUser && ownEmployeeId) {
    employeesQuery = employeesQuery.eq("id", ownEmployeeId);
  }

  const { data: employeesData } = await employeesQuery;
  const employees = (employeesData ?? []) as { id: string; nome: string }[];

  if (employees.length === 0) {
    return [];
  }

  const { data: linksData } = await admin
    .from("telegram_links")
    .select("id, employee_id, telegram_name")
    .in(
      "employee_id",
      employees.map((employee) => employee.id),
    );
  const links = (linksData ?? []) as {
    id: string;
    employee_id: string;
    telegram_name: string | null;
  }[];

  return employees.map((employee) => ({
    employeeId: employee.id,
    name: employee.nome,
    links: links
      .filter((link) => link.employee_id === employee.id)
      .map((link) => ({ id: link.id, name: link.telegram_name })),
  }));
}

export default async function AplicativoPage() {
  const { companyId, role, userId, employeeId, supportMode, redirectTo } =
    await getAccessContext({ allowLimited: true });

  if (!companyId || !role) {
    redirect(redirectTo ?? "/login");
  }

  let deviceCount = 0;
  let telegramRows: TelegramEmployeeRow[] = [];

  if (!supportMode) {
    if (userId) {
      const admin = createSupabaseAdminClient();
      const { count } = await admin
        .from("push_subscriptions")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userId);

      deviceCount = count ?? 0;
    }

    telegramRows = await loadTelegramRows(
      companyId,
      isAdmin(role),
      employeeId ?? null,
    );
  }

  const telegramConfigured = Boolean(
    process.env.TELEGRAM_BOT_TOKEN &&
    process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME,
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        icon={Smartphone}
        title="Aplicativo"
        description="Use o SuaVez como um aplicativo no seu celular."
      />

      <Panel
        title="Instalar no celular"
        description="O ícone fica na tela inicial e o painel abre em tela cheia, sem a barra do navegador."
      >
        <InstallAppCard />
      </Panel>

      <Panel
        title="Avisos de atendimento"
        description="Receba avisos no celular, como o lembrete 10 minutos antes de cada atendimento confirmado."
      >
        <PushToggle
          publicKey={process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? ""}
          deviceCount={deviceCount}
        />
      </Panel>

      <Panel
        title="Alerta no painel"
        description="Um aviso na tela, com som opcional, quando o painel estiver aberto."
      >
        <AlertSoundToggle />
      </Panel>

      <Panel
        title="Avisos por Telegram"
        description="Funciona em qualquer celular, sem instalar o aplicativo, e também para quem não tem login no sistema."
      >
        <TelegramPanel
          rows={telegramRows}
          isAdmin={isAdmin(role)}
          configured={telegramConfigured}
        />
      </Panel>
    </div>
  );
}
