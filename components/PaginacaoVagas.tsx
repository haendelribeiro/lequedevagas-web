import Link from 'next/link';
import { IconeSeta } from '@/components/Icones';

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
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-borda-campo bg-campo px-3 text-xs font-medium text-principal no-underline transition-colors hover:bg-superficie-hover"
        >
          <IconeSeta direcao="esquerda" tamanho={13} />
          <span>Anterior</span>
        </Link>
      )}

      {paginas.map((num) => {
        const ativa = num === paginaAtual;
        return (
          <Link
            key={num}
            href={gerarHref(num)}
            aria-current={ativa ? 'page' : undefined}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-semibold no-underline transition-colors ${
              ativa
                ? 'border-acao bg-acao text-sobre-acao shadow-xs'
                : 'border-borda bg-campo text-principal hover:border-borda-campo hover:bg-superficie-hover'
            }`}
          >
            {num}
          </Link>
        );
      })}

      {paginaAtual < totalPaginas && (
        <Link
          href={gerarHref(paginaAtual + 1)}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-borda-campo bg-campo px-3 text-xs font-medium text-principal no-underline transition-colors hover:bg-superficie-hover"
        >
          <span>Próxima</span>
          <IconeSeta direcao="direita" tamanho={13} />
        </Link>
      )}
    </nav>
  );
}
