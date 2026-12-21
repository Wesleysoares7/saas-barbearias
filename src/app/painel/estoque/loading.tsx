export default function EstoqueLoading() {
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

      {/* Stat Cards Skeleton */}
      <div className="grid grid-cols-2 gap-3">
        <div className="h-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        <div className="h-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
      </div>

      {/* Tabs Skeleton */}
      <div className="h-11 w-32 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />

      {/* Panel Title Skeleton */}
      <div className="space-y-3">
        <div className="h-6 w-40 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        <div className="h-4 w-96 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
      </div>

      {/* Filters Skeleton */}
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <div className="h-11 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          <div className="h-11 w-48 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          <div className="h-11 w-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        </div>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-10 w-28 animate-pulse rounded-full" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          ))}
        </div>
      </div>

      {/* Table Skeleton (Desktop) */}
      <div className="hidden md:block space-y-3">
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          ))}
        </div>
      </div>

      {/* Mobile Cards Skeleton */}
      <div className="space-y-3 md:hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        ))}
      </div>

      {/* Pagination Skeleton */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="h-4 w-40 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        <div className="flex gap-2">
          <div className="h-11 w-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          <div className="h-11 w-24 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
        </div>
      </div>
    </div>
  );
}
