'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import AcoesContatoCandidata from '@/components/AcoesContatoCandidata';
import { IconeDownload } from '@/components/Icones';
import Botao from '@/components/ui/Botao';
import { gerarCsvCandidaturas, normalizarTexto } from '@/lib/utilidades';
import type { Candidatura, Vaga } from '@/lib/tipos';

export type ListaCandidaturasVaga = {
  vaga: Vaga;
  candidaturas: Candidatura[];
};

export default function PainelCandidaturasEmpresa({
  empresaSlug,
  listas,
}: {
  empresaSlug: string;
  listas: ListaCandidaturasVaga[];
}) {
  const [vagaFiltroId, setVagaFiltroId] = useState('');
  const [busca, setBusca] = useState('');
  const selectId = useId();
  const buscaId = useId();

  const vagasComCandidaturas = useMemo(
    () => listas.filter((item) => item.candidaturas.length > 0),
    [listas],
  );

  const registros = useMemo(
    () =>
      listas.flatMap(({ vaga, candidaturas }) =>
        candidaturas.map((candidatura) => ({ vaga, candidatura })),
      ),
    [listas],
  );

  const habilidadesFrequentes = useMemo(() => {
    const mapa = new Map<string, number>();
    for (const item of registros) {
      for (const hab of item.candidatura.habilidades) {
        mapa.set(hab, (mapa.get(hab) ?? 0) + 1);
      }
    }
    return [...mapa.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [registros]);

  const termoNormalizado = normalizarTexto(busca.trim());
  const filtrados = useMemo(
    () =>
      registros.filter(({ vaga, candidatura }) => {
        if (vagaFiltroId && vaga.id !== vagaFiltroId) return false;
        if (!termoNormalizado) return true;
        return (
          normalizarTexto(candidatura.nome).includes(termoNormalizado) ||
          normalizarTexto(candidatura.email).includes(termoNormalizado) ||
          candidatura.habilidades.some((hab) =>
            normalizarTexto(hab).includes(termoNormalizado),
          )
        );
      }),
    [registros, vagaFiltroId, termoNormalizado],
  );

  function exportarCsv() {
    const csv = gerarCsvCandidaturas(
      filtrados.map(({ vaga, candidatura }) => ({
        vagaTitulo: vaga.titulo,
        vagaArea: vaga.area,
        vagaSenioridade: vaga.senioridade,
        vagaArquivada: vaga.arquivada,
        candidataNome: candidatura.nome,
        candidataEmail: candidatura.email,
        habilidades: candidatura.habilidades,
        enviadaEm: candidatura.enviadaEm,
      })),
    );

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `candidaturas-${empresaSlug}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="space-y-4 rounded-2xl border border-borda bg-superficie p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="m-0 text-lg font-bold text-principal">
            Candidaturas recebidas ({registros.length})
          </h2>
          <p className="m-0 mt-0.5 text-xs text-suave">
            Filtre por vaga, pesquise por habilidades ou exporte os dados reais para planilha.
          </p>
        </div>

        {registros.length > 0 && (
          <Botao
            variante="secundario"
            onClick={exportarCsv}
            disabled={filtrados.length === 0}
            className="text-xs"
          >
            <IconeDownload tamanho={14} />
            <span>Exportar CSV ({filtrados.length})</span>
          </Botao>
        )}
      </div>

      {registros.length === 0 ? (
        <p className="text-sm text-suave">
          Nenhuma candidatura recebida ainda nas suas vagas.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor={selectId} className="sr-only">
                Filtrar candidaturas por vaga
              </label>
              <select
                id={selectId}
                value={vagaFiltroId}
                onChange={(e) => setVagaFiltroId(e.target.value)}
                className="h-10 w-full rounded-lg border border-borda-campo bg-campo px-3 text-sm text-principal transition focus:border-foco focus:outline-none focus:ring-2 focus:ring-foco/20"
              >
                <option value="">Todas as vagas ({registros.length})</option>
                {vagasComCandidaturas.map(({ vaga, candidaturas }) => (
                  <option key={vaga.id} value={vaga.id}>
                    {vaga.titulo} ({candidaturas.length})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={buscaId} className="sr-only">
                Buscar por nome, e-mail ou habilidade
              </label>
              <input
                id={buscaId}
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por nome, e-mail ou habilidade…"
                className="h-10 w-full rounded-lg border border-borda-campo bg-campo px-3 text-sm text-principal placeholder:text-suave transition focus:border-foco focus:outline-none focus:ring-2 focus:ring-foco/20"
              />
            </div>
          </div>

          {habilidadesFrequentes.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-suave">Mais frequentes:</span>
              {habilidadesFrequentes.map(([hab, qtd]) => {
                const ativa = normalizarTexto(busca.trim()) === normalizarTexto(hab);
                return (
                  <button
                    key={hab}
                    type="button"
                    aria-pressed={ativa}
                    onClick={() => setBusca(ativa ? '' : hab)}
                    className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors ${
                      ativa
                        ? 'border-acao bg-acao text-sobre-acao'
                        : 'border-borda bg-campo text-principal hover:border-borda-campo'
                    }`}
                  >
                    {hab} · {qtd}
                  </button>
                );
              })}
            </div>
          )}

          {filtrados.length === 0 ? (
            <p className="m-0 rounded-xl border border-borda bg-fundo p-4 text-center text-sm text-suave">
              Nenhuma candidatura corresponde ao filtro atual.
            </p>
          ) : (
            <ul className="m-0 list-none space-y-2.5 p-0">
              {filtrados.map(({ vaga, candidatura }) => (
                <li
                  key={candidatura.id}
                  className="space-y-1.5 rounded-xl border border-borda bg-fundo p-4 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-principal">{candidatura.nome}</strong>
                      <Link
                        href={`/vagas/${vaga.id}`}
                        className="rounded bg-superficie px-2 py-0.5 text-xs font-medium text-principal no-underline hover:underline"
                      >
                        {vaga.titulo}
                      </Link>
                      {vaga.arquivada && (
                        <span className="rounded-full bg-aviso-fundo px-2 py-0.5 text-[11px] font-medium text-aviso">
                          Vaga arquivada
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-suave">
                      {new Date(candidatura.enviadaEm).toLocaleDateString('pt-BR')}
                    </span>
                  </div>

                  <AcoesContatoCandidata
                    email={candidatura.email}
                    nome={candidatura.nome}
                  />

                  {candidatura.habilidades.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {candidatura.habilidades.map((hab) => (
                        <span
                          key={hab}
                          className="rounded border border-borda bg-superficie px-2 py-0.5 text-[11px] text-principal"
                        >
                          {hab}
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
