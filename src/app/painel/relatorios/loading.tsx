export default function RelatoriosLoading() {
  return (
    <div className="space-y-5">
      {/* PageHeader */}
      <div className="space-y-2">
        <div className="flex items-start gap-4">
          <div className="size-10 shrink-0 animate-pulse rounded-2xl bg-[#121C30]" />
          <div className="space-y-2">
            <div className="h-6 w-56 animate-pulse rounded-2xl bg-[#121C30]" />
            <div className="h-4 w-96 animate-pulse rounded-2xl bg-[#121C30]" />
          </div>
        </div>
      </div>

      {/* Form section */}
      <div className="mt-5 space-y-3 rounded-xl border border-[#23324D] bg-[#121C30]/20 p-4">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <div className="h-4 w-20 animate-pulse rounded-xl bg-[#121C30] mb-2" />
            <div className="h-10 w-full animate-pulse rounded-lg bg-[#121C30]" />
          </div>
          <div>
            <div className="h-4 w-20 animate-pulse rounded-xl bg-[#121C30] mb-2" />
            <div className="h-10 w-full animate-pulse rounded-lg bg-[#121C30]" />
          </div>
        </div>
        <div className="h-10 w-32 animate-pulse rounded-lg bg-[#121C30]" />
      </div>

      {/* Export links grid */}
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-[#23324D] bg-[#121C30]/20 p-4">
          <div className="h-5 w-32 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-3 w-48 animate-pulse rounded-xl bg-[#121C30]" />
        </div>

        <div className="space-y-3 rounded-xl border border-[#23324D] bg-[#121C30]/20 p-4">
          <div className="h-5 w-32 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-3 w-48 animate-pulse rounded-xl bg-[#121C30]" />
        </div>

        <div className="space-y-3 rounded-xl border border-[#23324D] bg-[#121C30]/20 p-4">
          <div className="h-5 w-32 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-3 w-48 animate-pulse rounded-xl bg-[#121C30]" />
        </div>

        <div className="space-y-3 rounded-xl border border-[#23324D] bg-[#121C30]/20 p-4">
          <div className="h-5 w-32 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-3 w-48 animate-pulse rounded-xl bg-[#121C30]" />
        </div>
      </div>
    </div>
  );
}
