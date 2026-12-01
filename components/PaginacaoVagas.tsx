import Link from 'next/link';

type Props = {
  paginaAtual: number;
  totalPaginas: number;
  parametrosAtuais: Record<string, string | undefined>;
};

export default function PaginacaoVagas({
  paginaAtual,
  totalPaginas,
  parametrosAtuais,
}: Props) {
  if (totalPaginas <= 1) return null;

  function gerarHref(pagina: number) {
    const params = new URLSearchParams();
    for (const [chave, valor] of Object.entries(parametrosAtuais)) {
      if (valor && chave !== 'pagina') {
        params.set(chave, valor);
      }
    }
    params.set('pagina', String(pagina));
    return `/vagas?${params.toString()}`;
  }

  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginação de vagas" className="flex flex-wrap items-center justify-center gap-2 pt-4">
      {paginaAtual > 1 && (
        <Link
          href={gerarHref(paginaAtual - 1)}
          className="rounded-lg border border-borda-campo bg-superficie px-3 py-1.5 text-xs font-medium text-principal no-underline hover:bg-fundo"
        >
          ← Anterior
        </Link>
      )}

      {paginas.map((num) => {
        const ativa = num === paginaAtual;
        return (
          <Link
            key={num}
            href={gerarHref(num)}
            aria-current={ativa ? 'page' : undefined}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold no-underline transition-colors ${
              ativa
                ? 'border-principal bg-principal text-fundo'
                : 'border-borda bg-superficie text-principal hover:border-borda-campo'
            }`}
          >
            {num}
          </Link>
        );
      })}

      {paginaAtual < totalPaginas && (
        <Link
          href={gerarHref(paginaAtual + 1)}
          className="rounded-lg border border-borda-campo bg-superficie px-3 py-1.5 text-xs font-medium text-principal no-underline hover:bg-fundo"
        >
          Próxima →
        </Link>
      )}
    </nav>
  );
}
