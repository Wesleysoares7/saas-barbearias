export default function ConfiguracoesLoading() {
  return (
    <div className="space-y-4 sm:space-y-5 pb-24" aria-busy="true" aria-label="Carregando configurações">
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

      {/* Panel 1: Dados da empresa */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="h-10 w-24 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
      </div>

      {/* Panel 2: Logo da empresa */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div className="h-32 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-10 w-32 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>

      {/* Panel 3: Taxas da maquininha */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className="h-10 w-24 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>

      {/* Panel 4: Agendamento online */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-10 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className="h-10 w-24 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>

      {/* Panel 5: Tema de cores */}
      <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: "#121C30", border: "1px solid #23324D" }}>
        <div className="space-y-1">
          <div className="h-6 w-40 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          <div className="h-4 w-56 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            <div className="h-12 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-12 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-12 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
            <div className="h-12 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
          </div>
          <div className="h-10 w-24 animate-pulse rounded-lg" style={{ backgroundColor: "#23324D" }} />
        </div>
      </div>
    </div>
  );
}
