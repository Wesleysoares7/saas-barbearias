export default function AplicativoLoading() {
  return (
    <div className="space-y-4 sm:space-y-5 pb-24" aria-busy="true" aria-label="Carregando">
      <div className="space-y-2">
        <div className="h-9 w-1/3 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30" }} />
        <div className="h-4 w-2/3 animate-pulse rounded-2xl" style={{ backgroundColor: "#121C30" }} />
      </div>

      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl"
          style={{
            backgroundColor: "#121C30",
            border: "1px solid #23324D",
            padding: "1.5rem",
            minHeight: "150px",
          }}
        >
          <div className="space-y-3">
            <div className="h-5 w-1/4 animate-pulse rounded-2xl bg-opacity-50" style={{ backgroundColor: "#23324D" }} />
            <div className="h-4 w-full animate-pulse rounded-2xl bg-opacity-50" style={{ backgroundColor: "#23324D" }} />
            <div className="h-4 w-5/6 animate-pulse rounded-2xl bg-opacity-50" style={{ backgroundColor: "#23324D" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
