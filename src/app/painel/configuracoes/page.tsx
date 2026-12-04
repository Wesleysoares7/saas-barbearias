import { redirect } from "next/navigation";
import { Settings } from "lucide-react";

import { CompanyInfoForm } from "@/components/painel/configuracoes/company-info-form";
import { LogoForm } from "@/components/painel/configuracoes/logo-form";
import { ThemeForm } from "@/components/painel/configuracoes/theme-form";
import { CardFeeForm } from "@/components/painel/configuracoes/card-fee-form";
import { BookingLinkForm } from "@/components/painel/configuracoes/booking-link-form";
import { PageHeader } from "@/components/painel/ui/page-header";
import { Panel } from "@/components/painel/ui/panel";
import { canAccessModule, getAccessContext } from "@/lib/auth/access";
import { getTheme } from "@/lib/themes";

export default async function ConfiguracoesPage() {
  const { supabase, companyId, role, redirectTo } = await getAccessContext({
    allowLimited: true,
  });

  if (!companyId || !role) {
    redirect(redirectTo ?? "/login");
  }

  if (!canAccessModule(role, "configuracoes")) {
    redirect("/painel");
  }

  const { data: company, error } = await supabase
    .from("companies")
    .select(
      "nome, telefone, endereco, cidade, uf, email_contato, logo, tema, documento, taxa_cartao_credito, taxa_cartao_debito, slug, agendamento_online, agendamento_intervalo_min, agendamento_antecedencia_min, agendamento_dias_max, agendamento_cancelamento_min",
    )
    .eq("id", companyId)
    .maybeSingle();

  if (error) {
    console.error(error.code, error.message);
  }

  const { count: workHoursCount } = await supabase
    .from("employee_work_hours")
    .select("id", { count: "exact", head: true })
    .eq("company_id", companyId);
  const hasWorkHours = (workHoursCount ?? 0) > 0;

  const logoPath =
    typeof company?.logo === "string" && company.logo ? company.logo : null;
  const logoUrl = logoPath
    ? supabase.storage.from("company-logos").getPublicUrl(logoPath).data
        .publicUrl
    : null;

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        icon={Settings}
        title="Configuracoes"
        description="Ajustes da sua empresa."
      />

      <Panel
        title="Dados da empresa"
        description="Informações de contato da sua empresa."
      >
        <CompanyInfoForm
          company={{
            nome: company?.nome ?? null,
            telefone: company?.telefone ?? null,
            endereco: company?.endereco ?? null,
            cidade: company?.cidade ?? null,
            uf: company?.uf ?? null,
            email_contato: company?.email_contato ?? null,
            documento: company?.documento ?? null,
          }}
        />
      </Panel>

      <Panel
        title="Logo da empresa"
        description="Aparece para identificar sua empresa no painel."
      >
        <LogoForm
          logoUrl={logoUrl}
          companyName={company?.nome ?? "Minha empresa"}
        />
      </Panel>

      <Panel
        title="Taxas da maquininha"
        description="Percentual descontado de cada pagamento no cartão. Pode ser 0."
      >
        <CardFeeForm
          currentDebitFee={company?.taxa_cartao_debito ?? null}
          currentCreditFee={company?.taxa_cartao_credito ?? null}
        />
      </Panel>

      <Panel
        title="Agendamento online"
        description="Envie um link para o cliente ver os horários livres e pedir um agendamento. Você confirma cada pedido."
      >
        <BookingLinkForm
          companyName={company?.nome ?? "Minha empresa"}
          hasWorkHours={hasWorkHours}
          saved={{
            slug: company?.slug ?? null,
            enabled: company?.agendamento_online ?? false,
            intervalMin: company?.agendamento_intervalo_min ?? 30,
            leadMin: company?.agendamento_antecedencia_min ?? 60,
            maxDays: company?.agendamento_dias_max ?? 30,
            cancelMin: company?.agendamento_cancelamento_min ?? 120,
          }}
        />
      </Panel>

      <Panel
        title="Tema de cores"
        description="Escolha a cor de destaque do painel. Vale para todos os usuarios da empresa."
      >
        <ThemeForm currentTheme={getTheme(company?.tema).value} />
      </Panel>
    </div>
  );
}
