import Link from 'next/link';
import { IconeSeta } from '@/components/Icones';
import type { Numeros } from '@/lib/tipos';

type Props = {
  numeros: Numeros;
  areaSelecionada?: string;
  senioridadeSelecionada?: string;
  modo?: 'completo' | 'compacto';
};

type ItemBarra = {
  chave: string;
  quantidade: number;
  ativa: boolean;
  href: string;
};

function BlocoDistribuicao({
  titulo,
  itens,
  total,
}: {
  titulo: string;
  itens: ItemBarra[];
  total: number;
}) {
  if (itens.length === 0) return null;
  const divisor = Math.max(1, total);

  return (
    <div className="space-y-2.5 rounded-xl border border-borda bg-campo p-3.5">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-suave">
        {titulo}
      </h3>
      <ul className="list-none space-y-2 p-0">
        {itens.map((item) => {
          const percentual = Math.round((item.quantidade / divisor) * 100);
          return (
            <li key={item.chave}>
              <Link
                href={item.href}
                aria-current={item.ativa ? 'true' : undefined}
                className={`group block rounded-lg p-1.5 no-underline transition-colors ${
                  item.ativa
                    ? 'bg-destaque-fundo text-destaque'
                    : 'text-principal hover:bg-superficie-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={item.ativa ? 'font-bold' : 'font-medium'}>
                    {item.chave}
                  </span>
                  <span className="font-mono tabular-nums text-suave">
                    <strong className={item.ativa ? 'text-destaque' : 'text-principal'}>
                      {item.quantidade}
                    </strong>{' '}
                    ({percentual}%)
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-superficie"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      item.ativa ? 'bg-destaque' : 'bg-principal/75 group-hover:bg-destaque'
                    }`}
                    style={{ width: `${Math.max(item.quantidade > 0 ? 4 : 0, percentual)}%` }}
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function EstatisticasMercado({
  numeros,
  areaSelecionada,
  senioridadeSelecionada,
  modo = 'completo',
}: Props) {
  const total = numeros.total;

  const itensArea: ItemBarra[] = Object.entries(numeros.porArea)
    .sort(([, a], [, b]) => b - a)
    .map(([area, quantidade]) => {
      const ativa = areaSelecionada === area;
      return {
        chave: area,
        quantidade,
        ativa,
        href: ativa ? '/vagas' : `/vagas?area=${encodeURIComponent(area)}`,
      };
    });

  const itensSenioridade: ItemBarra[] = Object.entries(numeros.porSenioridade).map(
    ([nivel, quantidade]) => {
      const ativa = senioridadeSelecionada === nivel;
      return {
        chave: nivel,
        quantidade,
        ativa,
        href: ativa ? '/vagas' : `/vagas?senioridade=${encodeURIComponent(nivel)}`,
      };
    },
  );

  const percentualIniciante =
    total > 0 ? Math.round((numeros.aceitamIniciante / total) * 100) : 0;

  const gradeDistribuicao = (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <BlocoDistribuicao titulo="Distribuição por área" itens={itensArea} total={total} />
      <BlocoDistribuicao
        titulo="Distribuição por senioridade"
        itens={itensSenioridade}
        total={total}
      />
    </div>
  );

  if (modo === 'compacto') {
    return (
      <section
        aria-label="Números do mercado no mural"
        className="rounded-2xl border border-borda bg-superficie px-4 py-3 sm:px-5"
      >
        <details className="group">
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 select-none [&::-webkit-details-marker]:hidden">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-principal">Resumo do mural:</span>
              <span className="rounded-full border border-borda bg-campo px-2.5 py-0.5 font-medium text-principal">
                Abertas: <strong className="font-mono">{total}</strong>
              </span>
              <span className="rounded-full bg-sucesso-fundo px-2.5 py-0.5 font-medium text-sucesso">
                Iniciantes: <strong className="font-mono">{numeros.aceitamIniciante}</strong> ({percentualIniciante}%)
              </span>
              <span className="rounded-full border border-borda bg-campo px-2.5 py-0.5 text-suave">
                Arquivadas: <strong className="font-mono text-principal">{numeros.arquivadas}</strong>
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-destaque">
              <span className="group-open:hidden">Ver distribuição por área</span>
              <span className="hidden group-open:inline">Ocultar distribuição</span>
              <IconeSeta
                direcao="baixo"
                tamanho={14}
                className="transition-transform group-open:rotate-180"
              />
            </span>
          </summary>

          <div className="pt-4">{gradeDistribuicao}</div>
        </details>
      </section>
    );
  }

  return (
    <section
      aria-label="Números do mercado no mural"
      className="space-y-4 rounded-2xl border border-borda bg-superficie p-4 sm:p-5"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-principal">
            Panorama do mural em tempo real
          </h2>
          <p className="mt-0.5 text-xs text-suave">
            Clique em uma área ou senioridade para filtrar as vagas diretamente.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-borda bg-campo px-3 py-1 font-medium text-principal">
            Abertas: <strong className="font-mono">{total}</strong>
          </span>
          <span className="rounded-full bg-sucesso-fundo px-3 py-1 font-medium text-sucesso">
            Aceitam iniciantes: <strong className="font-mono">{numeros.aceitamIniciante}</strong> ({percentualIniciante}%)
          </span>
          <span className="rounded-full border border-borda bg-campo px-3 py-1 text-suave">
            Arquivadas: <strong className="font-mono text-principal">{numeros.arquivadas}</strong>
          </span>
        </div>
      </div>

      {gradeDistribuicao}
    </section>
  );
}
