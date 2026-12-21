export default function NotificacoesLoading() {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* Page Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="size-8 shrink-0 animate-pulse rounded-lg bg-[#23324D]" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-5 w-2/3 animate-pulse rounded-lg bg-[#23324D]" />
            <div className="h-4 w-full animate-pulse rounded-lg bg-[#23324D]" />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="h-9 w-32 animate-pulse rounded-lg bg-[#23324D]" />
          <div className="h-9 w-40 animate-pulse rounded-lg bg-[#23324D]" />
        </div>
      </div>

      {/* Stats bar */}
      <div className="mt-4 h-14 animate-pulse rounded-lg border border-[#23324D] bg-[#121C30]" />

      {/* Notification items */}
      <div className="mt-4 space-y-3">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl border border-[#23324D] bg-[#121C30] p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-5 w-2/3 animate-pulse rounded-lg bg-[#23324D]" />
                <div className="h-4 w-full animate-pulse rounded-lg bg-[#23324D]" />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="h-6 w-20 animate-pulse rounded-full bg-[#23324D]" />
                <div className="h-6 w-24 animate-pulse rounded-full bg-[#23324D]" />
              </div>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="h-4 w-1/2 animate-pulse rounded-lg bg-[#23324D]" />
              <div className="h-4 w-1/2 animate-pulse rounded-lg bg-[#23324D]" />
              <div className="h-4 w-2/3 animate-pulse rounded-lg bg-[#23324D]" />
              <div className="h-4 w-1/2 animate-pulse rounded-lg bg-[#23324D]" />
            </div>

            <div className="mt-3 h-20 animate-pulse rounded-lg border border-[#23324D] bg-[#121C30]" />
          </div>
        ))}
      </div>
    </div>
  );
}
