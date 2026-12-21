export default function PlanoLoading() {
  return (
    <div className="space-y-4 sm:space-y-5 pb-24" aria-busy="true" aria-label="Carregando plano">
      {/* Page Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="size-8 shrink-0 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div>
            <div className="h-7 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
        </div>
        <div className="h-4 w-48 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
      </div>

      {/* Panel 1: Status do plano */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div>
            <div className="h-4 w-20 animate-pulse rounded-lg mb-2" style={{ backgroundColor: "#23324D" }} />
            <div className="h-8 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
        </div>
      </div>

      {/* Panel 2: Contratar plano ou Contratação de plano */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div className="h-20 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>

      {/* Panel 3: Exportar dados */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div className="h-4 w-full animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>
    </div>
  );
}
