import { CatalogLoadingSkeleton } from "@/components/page-skeleton";

export default function ClientesLoading() {
  return <CatalogLoadingSkeleton titleWidth="w-1/3" subtitleWidth="w-2/3" listItems={5} />;
}
