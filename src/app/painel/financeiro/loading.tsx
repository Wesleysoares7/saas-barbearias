export default function FinanceiroLoading() {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* Page Header Skeleton */}
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-4 w-1/2 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          <div className="h-3 w-3/4 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        </div>
      </div>

      {/* Period Picker Skeleton */}
      <div className="h-11 w-64 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />

      {/* Tabs Navigation Skeleton */}
      <div className="flex gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-11 w-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        ))}
      </div>

      {/* Stat Cards Skeleton - Resumo */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        ))}
      </div>

      {/* Main Panel Skeleton */}
      <div className="space-y-3">
        <div className="h-6 w-40 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
