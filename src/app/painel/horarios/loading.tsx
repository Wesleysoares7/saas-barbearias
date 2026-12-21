export default function HorariosLoading() {
  return (
    <div className="space-y-4 pb-24" aria-busy="true" aria-label="Carregando">
      {/* PageHeader skeleton */}
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-4 w-1/2 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-3 w-3/4 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        </div>
      </div>

      {/* Panel skeleton with employee work hours */}
      <div className="space-y-3">
        {/* Panel header */}
        <div className="space-y-2">
          <div className="h-5 w-1/3 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-4 w-2/3 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        </div>

        {/* Employee work hours items list skeleton */}
        <div className="space-y-2">
          <div className="h-20 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-2xl border border-[#23324D] bg-[#121C30]" />
        </div>
      </div>
    </div>
  );
}
