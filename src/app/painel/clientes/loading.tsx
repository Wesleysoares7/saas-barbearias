export default function ClientesLoading() {
  return (
    <div className="space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      {/* PageHeader skeleton */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-9 w-1/3 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30" }} />
            <div className="h-4 w-2/3 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30" }} />
          </div>
          <div className="h-11 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
        </div>
      </div>

      {/* Panel with list skeleton */}
      <div
        className="animate-pulse rounded-xl p-4"
        style={{
          backgroundColor: "#121C30",
          border: "1px solid #23324D",
        }}
      >
        {/* Panel header */}
        <div className="mb-4 space-y-1">
          <div className="h-6 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-24 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>

        <div className="space-y-3">
          {/* ListToolbar skeleton */}
          <div className="h-10 w-full animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />

          {/* Customer items skeleton */}
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-lg p-3"
              style={{
                backgroundColor: "#23324D",
                border: "1px solid #23324D",
              }}
            >
              <div className="space-y-2">
                <div className="h-4 w-48 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-3 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
                  <div className="h-3 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#121C30" }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination skeleton */}
        <div className="mt-4 flex justify-center gap-2">
          <div className="h-10 w-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>
    </div>
  );
}
