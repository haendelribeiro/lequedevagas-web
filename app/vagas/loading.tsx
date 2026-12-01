export default function VagasLoading() {
  return (
    <div aria-busy="true" aria-label="Carregando mural de vagas" className="space-y-6 motion-safe:animate-pulse">
      <div className="flex items-center justify-between gap-4 border-b border-borda pb-5">
        <div className="space-y-2">
          <div className="h-8 w-48 rounded-lg bg-superficie" />
          <div className="h-4 w-72 rounded-lg bg-superficie" />
        </div>
        <div className="h-9 w-32 rounded-lg bg-superficie" />
      </div>

      <div className="h-28 rounded-2xl border border-borda bg-superficie" />
      <div className="h-32 rounded-2xl border border-borda bg-superficie" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-48 rounded-2xl border border-borda bg-superficie p-5" />
        ))}
      </div>
    </div>
  );
}
