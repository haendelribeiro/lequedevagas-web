export default function VagasLoading() {
  return (
    <div aria-busy="true" aria-label="Carregando mural de vagas" className="space-y-6 motion-safe:animate-pulse">
      <div className="flex flex-col justify-between gap-4 border-b border-borda pb-5 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="h-9 w-52 rounded-lg bg-superficie" />
          <div className="h-4 w-80 max-w-full rounded-lg bg-superficie" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-32 rounded-lg border border-borda bg-superficie" />
        </div>
      </div>

      <div className="h-12 rounded-2xl border border-borda bg-superficie" />

      <div className="space-y-3 rounded-2xl border border-borda bg-superficie p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="h-10 rounded-lg bg-campo sm:col-span-12 lg:col-span-4" />
          <div className="h-10 rounded-lg bg-campo sm:col-span-5 lg:col-span-3" />
          <div className="h-10 rounded-lg bg-campo sm:col-span-5 lg:col-span-3" />
          <div className="h-10 rounded-lg bg-campo sm:col-span-2 lg:col-span-2" />
        </div>
        <div className="h-7 w-72 max-w-full rounded-full bg-campo" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-52 rounded-2xl border border-borda bg-superficie p-5" />
        ))}
      </div>
    </div>
  );
}
