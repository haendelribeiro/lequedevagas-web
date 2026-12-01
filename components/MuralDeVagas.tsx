import Link from 'next/link';
import BotaoCompartilhar from '@/components/BotaoCompartilhar';
import BotaoFavorito from '@/components/BotaoFavorito';
import { podeEditarVaga } from '@/lib/permissoes';
import type { Quem } from '@/lib/sessao';
import type { Vaga } from '@/lib/tipos';

type Props = {
  vagas: Vaga[];
  totalFiltradas: number;
  aceitamIniciante: number;
  quem: Quem | null;
};

export default function MuralDeVagas({
  vagas,
  totalFiltradas,
  aceitamIniciante,
  quem,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="m-0 text-sm text-suave" aria-live="polite">
        Exibindo <strong className="text-principal">{vagas.length}</strong> de{' '}
        <strong className="text-principal">{totalFiltradas}</strong> vagas encontradas ·{' '}
        <strong className="text-sucesso">{aceitamIniciante}</strong> aceitam iniciantes no total do mural
      </p>

      {vagas.length === 0 ? (
        <div className="rounded-2xl border border-borda bg-superficie px-6 py-12 text-center">
          <p className="m-0 text-base font-medium text-principal">
            Nenhuma vaga encontrada com esses filtros.
          </p>
          <p className="mt-2 text-sm text-suave">
            <Link href="/vagas" className="text-principal">
              Limpar todos os filtros
            </Link>
          </p>
        </div>
      ) : (
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {vagas.map((vaga) => {
            const podeEditar = podeEditarVaga(quem, vaga);
            return (
              <li
                key={vaga.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-borda bg-superficie p-5 transition-colors hover:border-borda-campo"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/empresas/${vaga.empresaSlug}`}
                      className="text-xs font-medium text-suave no-underline hover:text-principal hover:underline"
                    >
                      {vaga.empresa}
                    </Link>

                    <div className="flex items-center gap-2">
                      {vaga.aceitaIniciante && (
                        <span className="rounded-full bg-sucesso-fundo px-2.5 py-0.5 text-xs font-medium text-sucesso">
                          Aceita iniciante
                        </span>
                      )}
                      <BotaoFavorito vagaId={vaga.id} titulo={vaga.titulo} />
                    </div>
                  </div>

                  <h2 className="m-0 text-lg font-bold text-principal">
                    <Link
                      href={`/vagas/${vaga.id}`}
                      className="text-principal no-underline hover:underline"
                    >
                      {vaga.titulo}
                    </Link>
                  </h2>

                  <p className="m-0 flex flex-wrap items-center gap-1.5 text-xs text-suave">
                    <span>{vaga.local}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vaga.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vaga.senioridade}</span>
                  </p>

                  <p className="m-0 line-clamp-2 text-sm leading-relaxed text-suave">
                    {vaga.descricao}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-borda pt-3">
                  <span className="text-xs text-suave">
                    Publicada em {new Date(vaga.publicadaEm).toLocaleDateString('pt-BR')}
                  </span>

                  <div className="flex items-center gap-2">
                    <BotaoCompartilhar
                      vagaId={vaga.id}
                      titulo={vaga.titulo}
                      empresa={vaga.empresa}
                    />
                    {podeEditar && (
                      <Link
                        href={`/vagas/${vaga.id}/editar`}
                        className="rounded-lg border border-borda-campo px-2.5 py-1 text-xs font-medium text-principal no-underline hover:bg-fundo"
                      >
                        Editar
                      </Link>
                    )}
                    <Link
                      href={`/vagas/${vaga.id}`}
                      className="text-xs font-semibold text-principal no-underline hover:underline"
                    >
                      Ver detalhes →
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
