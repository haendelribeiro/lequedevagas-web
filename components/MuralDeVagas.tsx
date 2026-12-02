import Link from 'next/link';
import BotaoCompartilhar from '@/components/BotaoCompartilhar';
import BotaoFavorito from '@/components/BotaoFavorito';
import {
  IconeArea,
  IconeCalendario,
  IconeLocal,
  IconeNivel,
  IconeSeta,
} from '@/components/Icones';
import { podeEditarVaga } from '@/lib/permissoes';
import type { Quem } from '@/lib/sessao';
import type { Vaga } from '@/lib/tipos';

type Props = {
  vagas: Vaga[];
  totalFiltradas: number;
  aceitamIniciante: number;
  quem: Quem | null;
};

function obterIniciais(nome: string): string {
  const palavras = nome.trim().split(/\s+/).filter(Boolean);
  if (palavras.length >= 2) {
    return `${palavras[0][0]}${palavras[1][0]}`.toUpperCase();
  }
  return nome.slice(0, 2).toUpperCase();
}

export default function MuralDeVagas({
  vagas,
  totalFiltradas,
  aceitamIniciante,
  quem,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-suave" aria-live="polite">
        Exibindo <strong className="font-mono text-principal">{vagas.length}</strong> de{' '}
        <strong className="font-mono text-principal">{totalFiltradas}</strong> vagas encontradas ·{' '}
        <strong className="font-mono text-sucesso">{aceitamIniciante}</strong> aceitam iniciantes no mural
      </p>

      {vagas.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-borda bg-superficie px-6 py-12 text-center">
          <p className="text-base font-semibold text-principal">
            Nenhuma vaga encontrada com esses filtros.
          </p>
          <Link
            href="/vagas"
            className="rounded-lg border border-borda-campo bg-campo px-4 py-2 text-xs font-semibold text-principal no-underline hover:bg-superficie-hover"
          >
            Limpar todos os filtros
          </Link>
        </div>
      ) : (
        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
          {vagas.map((vaga) => {
            const podeEditar = podeEditarVaga(quem, vaga);
            return (
              <li
                key={vaga.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-borda bg-superficie p-5 transition duration-200 hover:-translate-y-0.5 hover:border-borda-campo hover:shadow-sm"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/empresas/${vaga.empresaSlug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-suave no-underline hover:text-principal"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 items-center justify-center rounded-md bg-destaque-fundo font-mono text-[10px] font-bold text-destaque"
                      >
                        {obterIniciais(vaga.empresa)}
                      </span>
                      <span className="hover:underline">{vaga.empresa}</span>
                    </Link>

                    <div className="flex items-center gap-2">
                      {vaga.aceitaIniciante && (
                        <span className="rounded-full bg-sucesso-fundo px-2.5 py-0.5 text-xs font-semibold text-sucesso">
                          Aceita iniciante
                        </span>
                      )}
                      <BotaoFavorito vagaId={vaga.id} titulo={vaga.titulo} />
                    </div>
                  </div>

                  <h2 className="text-lg font-bold tracking-tight text-principal">
                    <Link
                      href={`/vagas/${vaga.id}`}
                      className="text-principal no-underline hover:text-destaque hover:underline"
                    >
                      {vaga.titulo}
                    </Link>
                  </h2>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-suave">
                    <span className="inline-flex items-center gap-1 rounded-md border border-borda bg-campo px-2 py-0.5 text-principal">
                      <IconeLocal tamanho={12} className="text-suave" />
                      {vaga.local}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-borda bg-campo px-2 py-0.5 text-principal">
                      <IconeArea tamanho={12} className="text-suave" />
                      {vaga.area}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-borda bg-campo px-2 py-0.5 text-principal">
                      <IconeNivel tamanho={12} className="text-suave" />
                      {vaga.senioridade}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-sm leading-relaxed text-suave">
                    {vaga.descricao}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-borda pt-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-suave">
                    <IconeCalendario tamanho={12} />
                    <span>{new Date(vaga.publicadaEm).toLocaleDateString('pt-BR')}</span>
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
                        className="rounded-lg border border-borda-campo bg-campo px-2.5 py-1 text-xs font-medium text-principal no-underline hover:bg-superficie-hover"
                      >
                        Editar
                      </Link>
                    )}
                    <Link
                      href={`/vagas/${vaga.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-destaque-fundo px-2.5 py-1 text-xs font-semibold text-destaque no-underline transition hover:opacity-85"
                    >
                      <span>Ver detalhes</span>
                      <IconeSeta direcao="direita" tamanho={12} />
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
