export default function MinhaComissaoLoading() {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* PageHeader skeleton */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="size-10 shrink-0 animate-pulse rounded-2xl bg-[#121C30]" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-6 w-1/2 animate-pulse rounded-2xl bg-[#121C30]" />
            <div className="h-4 w-3/4 animate-pulse rounded-2xl bg-[#121C30]" />
          </div>
        </div>
      </div>

      {/* PeriodPicker skeleton */}
      <div className="flex gap-2">
        <div className="h-10 w-32 animate-pulse rounded-2xl bg-[#121C30]" />
        <div className="h-10 w-32 animate-pulse rounded-2xl bg-[#121C30]" />
      </div>

      {/* StatCards skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="col-span-2 h-24 animate-pulse rounded-2xl bg-[#121C30] sm:col-span-1" />
        <div className="h-24 animate-pulse rounded-2xl bg-[#121C30]" />
        <div className="h-24 animate-pulse rounded-2xl bg-[#121C30]" />
      </div>

      {/* Forecast message skeleton */}
      <div className="h-16 animate-pulse rounded-2xl bg-[#121C30]" />

      {/* Panel skeleton */}
      <div
        className="space-y-3 rounded-2xl p-4"
        style={{
          backgroundColor: "rgba(18, 28, 48, 0.1)",
          border: "1px solid #23324D",
        }}
      >
        {/* Panel title */}
        <div className="h-5 w-32 animate-pulse rounded-xl bg-[#121C30]" />

        {/* ListRow items */}
        <div className="space-y-2">
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
        </div>

        {/* Pagination skeleton */}
        <div className="mt-4 flex items-center justify-between">
          <div className="h-4 w-32 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="flex gap-2">
            <div className="h-9 w-9 animate-pulse rounded-xl bg-[#121C30]" />
            <div className="h-9 w-9 animate-pulse rounded-xl bg-[#121C30]" />
            <div className="h-9 w-9 animate-pulse rounded-xl bg-[#121C30]" />
          </div>
        </div>
      </div>
    </div>
  );
}
