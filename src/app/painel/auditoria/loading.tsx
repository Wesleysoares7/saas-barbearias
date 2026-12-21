export default function AuditoriaLoading() {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* PageHeader skeleton */}
      <div className="space-y-2">
        <div className="h-9 w-1/3 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30" }} />
        <div className="h-4 w-2/3 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30" }} />
      </div>

      {/* Filter form skeleton */}
      <div
        className="grid gap-3 rounded-xl animate-pulse p-4 md:grid-cols-5"
        style={{
          backgroundColor: "#121C30",
          border: "1px solid #23324D",
        }}
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 w-16 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-10 w-full animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
        ))}
        <div className="md:col-span-5 flex gap-2">
          <div className="h-10 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-20 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-48 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="md:col-span-5 flex gap-2">
          <div className="h-10 w-48 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-48 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>

      {/* Audit logs list skeleton */}
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <article
            key={i}
            className="animate-pulse rounded-xl p-4"
            style={{
              backgroundColor: "#121C30",
              border: "1px solid #23324D",
            }}
          >
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="h-3 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
              <div className="h-3 w-32 animate-pulse rounded-lg sm:justify-self-end" style={{ backgroundColor: "#23324D" }} />
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
              <div className="h-4 w-48 animate-pulse rounded-lg sm:justify-self-end" style={{ backgroundColor: "#23324D" }} />
            </div>

            <div className="mt-3 h-3 w-72 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />

            <div
              className="mt-3 h-24 w-full animate-pulse rounded-lg"
              style={{ backgroundColor: "#23324D" }}
            />
          </article>
        ))}
      </div>
    </div>
  );
}
