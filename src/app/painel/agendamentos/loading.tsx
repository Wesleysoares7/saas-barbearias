export default function AgendamentosLoading() {
  return (
    <div className="space-y-5">
      {/* PageHeader */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="size-10 shrink-0 animate-pulse rounded-2xl bg-[#121C30]" />
            <div className="space-y-2">
              <div className="h-6 w-48 animate-pulse rounded-2xl bg-[#121C30]" />
              <div className="h-4 w-96 animate-pulse rounded-2xl bg-[#121C30]" />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="h-11 w-32 animate-pulse rounded-2xl bg-[#121C30]" />
            <div className="h-11 w-40 animate-pulse rounded-2xl bg-[#121C30]" />
          </div>
        </div>
      </div>

      {/* AwaitingList skeleton */}
      <div className="space-y-3 border border-[#23324D] rounded-2xl p-4 bg-[#121C30]/20">
        <div className="h-5 w-32 animate-pulse rounded-xl bg-[#121C30]" />
        <div className="space-y-2">
          <div className="h-16 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-16 animate-pulse rounded-xl bg-[#121C30]" />
        </div>
      </div>

      {/* CancelNoticeList skeleton */}
      <div className="space-y-3 border border-[#23324D] rounded-2xl p-4 bg-[#121C30]/20">
        <div className="h-5 w-32 animate-pulse rounded-xl bg-[#121C30]" />
        <div className="space-y-2">
          <div className="h-16 animate-pulse rounded-xl bg-[#121C30]" />
        </div>
      </div>

      {/* Main list section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-6 w-56 animate-pulse rounded-xl bg-[#121C30]" />
        </div>

        {/* AppointmentsFilters */}
        <div className="flex gap-2">
          <div className="h-10 w-48 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-10 w-32 animate-pulse rounded-xl bg-[#121C30]" />
        </div>

        {/* Summary text */}
        <div className="h-4 w-64 animate-pulse rounded-xl bg-[#121C30]" />

        {/* Appointment groups */}
        <div className="space-y-5">
          {/* Group 1 */}
          <div className="space-y-3">
            <div className="h-3 w-24 animate-pulse rounded-xl bg-[#121C30]" />
            <div className="space-y-2">
              <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
              <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
              <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
            </div>
          </div>

          {/* Group 2 */}
          <div className="space-y-3">
            <div className="h-3 w-28 animate-pulse rounded-xl bg-[#121C30]" />
            <div className="space-y-2">
              <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
              <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
            </div>
          </div>
        </div>

        {/* Completed section */}
        <div className="space-y-4 border-t border-[#23324D] pt-6">
          <div className="h-6 w-56 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="space-y-3">
            <div className="h-3 w-24 animate-pulse rounded-xl bg-[#121C30]" />
            <div className="space-y-2">
              <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
              <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <div className="h-4 w-32 animate-pulse rounded-xl bg-[#121C30]" />
            <div className="flex gap-2">
              <div className="h-9 w-9 animate-pulse rounded-xl bg-[#121C30]" />
              <div className="h-9 w-9 animate-pulse rounded-xl bg-[#121C30]" />
              <div className="h-9 w-9 animate-pulse rounded-xl bg-[#121C30]" />
            </div>
          </div>
        </div>
      </div>

      {/* Voided appointments section (admin only) */}
      <div className="space-y-3 border-t border-[#23324D] pt-6">
        <div className="h-6 w-56 animate-pulse rounded-xl bg-[#121C30]" />
        <div className="h-4 w-40 animate-pulse rounded-xl bg-[#121C30]" />
        <div className="space-y-2">
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
          <div className="h-20 animate-pulse rounded-xl bg-[#121C30]" />
        </div>
      </div>
    </div>
  );
}
