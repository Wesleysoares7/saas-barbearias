import { Smartphone } from "lucide-react";
import { redirect } from "next/navigation";

import { PageHeader } from "@/components/painel/ui/page-header";
import { Panel } from "@/components/painel/ui/panel";
import { InstallAppCard } from "@/components/pwa/install-app-card";
import { PushToggle } from "@/components/pwa/push-toggle";
import { getAccessContext } from "@/lib/auth/access";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export default async function AplicativoPage() {
  const { companyId, role, userId, supportMode, redirectTo } =
    await getAccessContext({ allowLimited: true });

  if (!companyId || !role) {
    redirect(redirectTo ?? "/login");
  }

  let deviceCount = 0;

  if (userId && !supportMode) {
    const admin = createSupabaseAdminClient();
    const { count } = await admin
      .from("push_subscriptions")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId);

    deviceCount = count ?? 0;
  }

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
    </div>
  );
}
