export default function PainelLoading() {
  return (
    <div aria-busy="true" aria-label="Carregando painel" className="space-y-6 motion-safe:animate-pulse">
      <div className="h-10 w-64 rounded-lg bg-superficie" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-24 rounded-2xl border border-borda bg-superficie" />
        ))}
      </div>
      <div className="h-56 rounded-2xl border border-borda bg-superficie" />
    </div>
  );
}
