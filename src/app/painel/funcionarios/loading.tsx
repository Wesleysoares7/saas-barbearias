export default function FuncionariosLoading() {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* PageHeader skeleton */}
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-4 w-1/2 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-3 w-3/4 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        </div>
      </div>

      {/* RegisterMyselfAsEmployeeCard skeleton */}
      <div className="h-24 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />

      {/* Panel skeleton with ListToolbar and content */}
      <div className="space-y-3">
        {/* Panel header */}
        <div className="space-y-2">
          <div className="h-5 w-1/3 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-4 w-1/4 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        </div>

        {/* ListToolbar skeleton */}
        <div className="h-10 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />

        {/* Employee items list skeleton */}
        <div className="space-y-2">
          <div className="h-16 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-16 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-16 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        </div>

        {/* Pagination skeleton */}
        <div className="flex items-center justify-center gap-2 pt-4">
          <div className="h-9 w-9 animate-pulse rounded-lg border border-[#23324D] bg-[#121C30]" />
          <div className="h-9 w-16 animate-pulse rounded-lg border border-[#23324D] bg-[#121C30]" />
          <div className="h-9 w-9 animate-pulse rounded-lg border border-[#23324D] bg-[#121C30]" />
        </div>
      </div>
    </div>
  );
}
