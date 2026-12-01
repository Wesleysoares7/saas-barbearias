import { Smartphone } from "lucide-react";
import { redirect } from "next/navigation";

import { PageHeader } from "@/components/painel/ui/page-header";
import { Panel } from "@/components/painel/ui/panel";
import { InstallAppCard } from "@/components/pwa/install-app-card";
import { getAccessContext } from "@/lib/auth/access";

export default async function AplicativoPage() {
  const { companyId, role, redirectTo } = await getAccessContext({
    allowLimited: true,
  });

  if (!companyId || !role) {
    redirect(redirectTo ?? "/login");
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
        description="Em breve: um aviso no celular 10 minutos antes de cada atendimento confirmado."
      >
        <p className="text-sm text-muted-foreground">
          Para receber os avisos, primeiro instale o aplicativo. A ativação dos
          avisos chega na próxima atualização.
        </p>
      </Panel>
    </div>
  );
}
