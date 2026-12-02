export default function PainelLoading() {
  return (
    <div aria-busy="true" aria-label="Carregando painel" className="space-y-8 motion-safe:animate-pulse">
      <div className="flex flex-col justify-between gap-4 border-b border-borda pb-5 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="h-9 w-64 max-w-full rounded-lg bg-superficie" />
          <div className="h-4 w-72 max-w-full rounded-lg bg-superficie" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-32 rounded-lg bg-superficie" />
          <div className="h-9 w-24 rounded-lg bg-superficie" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-24 rounded-2xl border border-borda bg-superficie" />
        ))}
      </div>

      <div className="h-60 rounded-2xl border border-borda bg-superficie" />
    </div>
  );
}
