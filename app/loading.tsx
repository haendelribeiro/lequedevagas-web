export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Carregando conteúdo" className="space-y-8 motion-safe:animate-pulse">
      <div className="space-y-3">
        <div className="h-9 w-64 max-w-full rounded-xl bg-superficie" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-superficie" />
      </div>
      <div className="h-28 rounded-2xl border border-borda bg-superficie" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-48 rounded-2xl border border-borda bg-superficie p-5" />
        ))}
      </div>
    </div>
  );
}
