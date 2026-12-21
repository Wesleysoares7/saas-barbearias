export default function PageSkeleton() {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 animate-pulse rounded-2xl bg-surface-2" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-4 w-1/2 animate-pulse rounded-2xl bg-surface-2" />
          <div className="h-3 w-3/4 animate-pulse rounded-2xl bg-surface-2" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="h-20 animate-pulse rounded-2xl bg-surface-2" />
        <div className="h-20 animate-pulse rounded-2xl bg-surface-2" />
        <div className="col-span-2 h-20 animate-pulse rounded-2xl bg-surface-2 sm:col-span-1" />
      </div>

      <div className="h-72 animate-pulse rounded-2xl bg-surface-2" />
    </div>
  );
}

interface CatalogLoadingSkeletonProps {
  titleWidth?: string;
  subtitleWidth?: string;
  topButtons?: number;
  listItems?: number;
}

export function CatalogLoadingSkeleton({
  titleWidth = "w-1/3",
  subtitleWidth = "w-2/3",
  topButtons = 1,
  listItems = 5,
}: CatalogLoadingSkeletonProps) {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* PageHeader skeleton */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className={`h-9 ${titleWidth} animate-pulse rounded-2xl`} style={{ backgroundColor: "#121C30" }} />
            <div className={`h-4 ${subtitleWidth} animate-pulse rounded-2xl`} style={{ backgroundColor: "#121C30" }} />
          </div>
          <div className="h-11 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
        </div>
      </div>

      {/* Panel with list skeleton */}
      <div
        className="animate-pulse rounded-xl p-4"
        style={{
          backgroundColor: "#121C30",
          border: "1px solid #23324D",
        }}
      >
        {/* Panel header */}
        <div className="mb-4 space-y-1">
          <div className="h-6 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-24 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>

        <div className="space-y-3">
          {/* ListToolbar skeleton */}
          <div className="h-10 w-full animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />

          {/* Items skeleton */}
          {Array.from({ length: listItems }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-lg p-3"
              style={{
                backgroundColor: "#23324D",
                border: "1px solid #23324D",
              }}
            >
              <div className="space-y-2">
                <div className="h-4 w-48 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-3 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
                  <div className="h-3 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination skeleton */}
        <div className="mt-4 flex justify-center gap-2">
          <div className="h-10 w-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>
    </div>
  );
}

interface SettingsLoadingSkeletonProps {
  headerSize?: "small" | "medium";
  panels: Array<{
    id: string;
    titleWidth?: string;
    subtitleWidth?: string;
    contentHeight?: string;
    fieldCount?: number;
  }>;
}

export function SettingsLoadingSkeleton({
  headerSize = "medium",
  panels,
}: SettingsLoadingSkeletonProps) {
  return (
    <div className="space-y-4 sm:space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* Page Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className={`${headerSize === "small" ? "size-8" : "size-10"} shrink-0 animate-pulse rounded-lg`} style={{ backgroundColor: "#23324D" }} />
          <div>
            <div className={`${headerSize === "small" ? "h-7" : "h-8"} w-32 animate-pulse rounded-lg`} style={{ backgroundColor: "#23324D" }} />
          </div>
        </div>
        <div className="h-4 w-48 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
      </div>

      {/* Panels */}
      {panels.map((panel) => (
        <div
          key={panel.id}
          className="rounded-2xl p-5 space-y-4"
          style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}
        >
          <div className="space-y-1">
            <div className={`h-6 ${panel.titleWidth || "w-40"} animate-pulse rounded-lg`} style={{ backgroundColor: "#23324D" }} />
            <div className={`h-4 ${panel.subtitleWidth || "w-56"} animate-pulse rounded-lg`} style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className={panel.contentHeight || "h-20"} style={{ backgroundColor: "#23324D" }} />
        </div>
      ))}
    </div>
  );
}
