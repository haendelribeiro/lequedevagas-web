export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Carregando conteúdo" className="space-y-6 motion-safe:animate-pulse">
      <div className="h-9 w-64 rounded-xl bg-superficie" />
      <div className="h-24 rounded-2xl border border-borda bg-superficie" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-44 rounded-2xl border border-borda bg-superficie p-5" />
        ))}
      </div>
    </div>
  );
}
