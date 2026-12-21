import { SettingsLoadingSkeleton } from "@/components/page-skeleton";

export default function PlanoLoading() {
  return (
    <SettingsLoadingSkeleton
      headerSize="small"
      panels={[
        { id: "status", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-20" },
        { id: "contratar", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-20" },
        { id: "exportar", titleWidth: "w-40", subtitleWidth: "w-56", contentHeight: "h-20" },
      ]}
    />
  );
}
