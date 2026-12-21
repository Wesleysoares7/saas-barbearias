import { SettingsLoadingSkeleton } from "@/components/page-skeleton";

export default function ConfiguracoesLoading() {
  return (
    <SettingsLoadingSkeleton
      headerSize="small"
      panels={[
        { id: "empresa", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-56" },
        { id: "logo", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-40" },
        { id: "taxas", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-24" },
        { id: "agendamento", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-40" },
        { id: "cores", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-24" },
      ]}
    />
  );
}
