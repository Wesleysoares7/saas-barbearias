export default function EquipeLoading() {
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

      {/* Membros da equipe Section */}
      <div className="space-y-3">
        <div className="h-5 w-32 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />

        {/* Team Member Items Skeleton */}
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          ))}
        </div>
      </div>

      {/* Convites Section */}
      <div className="space-y-3">
        <div className="h-5 w-40 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />

        {/* Create Invite Form Skeleton */}
        <div className="h-12 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />

        {/* Invite Items Skeleton */}
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30", borderColor: "#23324D" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
