'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { normalizarTexto } from '@/lib/utilidades';
import type { Empresa } from '@/lib/tipos';

export type EmpresaResumo = Empresa & {
  vagasAbertas: number;
};

export default function BuscaEmpresas({ empresas }: { empresas: EmpresaResumo[] }) {
  const [termo, setTermo] = useState('');
  const [somenteComVagas, setSomenteComVagas] = useState(false);
  const inputId = useId();
  const checkId = useId();

  const termoNormalizado = normalizarTexto(termo.trim());
  const filtradas = empresas.filter((empresa) => {
    if (somenteComVagas && empresa.vagasAbertas === 0) return false;
    if (!termoNormalizado) return true;
    return (
      normalizarTexto(empresa.nome).includes(termoNormalizado) ||
      normalizarTexto(empresa.sobre).includes(termoNormalizado)
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-borda bg-superficie p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <label htmlFor={inputId} className="sr-only">
            Buscar empresa por nome ou descrição
          </label>
          <input
            id={inputId}
            type="search"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Buscar empresa por nome ou área de atuação…"
            className="h-10 w-full rounded-lg border border-borda-campo bg-campo px-3 text-sm text-principal placeholder:text-suave transition focus:border-foco focus:outline-none focus:ring-2 focus:ring-foco/20"
          />
        </div>

        <label
          htmlFor={checkId}
          className="flex cursor-pointer items-center gap-2 text-sm text-principal"
        >
          <input
            id={checkId}
            type="checkbox"
            checked={somenteComVagas}
            onChange={(e) => setSomenteComVagas(e.target.checked)}
            className="h-4 w-4 accent-acao"
          />
          <span>Somente com vagas abertas</span>
        </label>
      </div>

      <p className="m-0 text-sm text-suave" aria-live="polite">
        Exibindo <strong className="text-principal">{filtradas.length}</strong> de{' '}
        <strong className="text-principal">{empresas.length}</strong> empresas cadastradas.
      </p>

      {filtradas.length === 0 ? (
        <div className="rounded-2xl border border-borda bg-superficie px-6 py-10 text-center text-sm text-suave">
          Nenhuma empresa encontrada com esse termo.{' '}
          <button
            type="button"
            onClick={() => {
              setTermo('');
              setSomenteComVagas(false);
            }}
            className="cursor-pointer font-semibold text-destaque underline"
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {filtradas.map((empresa) => (
            <li
              key={empresa.slug}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-borda bg-superficie p-5 transition-colors hover:border-borda-campo"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0 text-lg font-bold text-principal">
                    <Link
                      href={`/empresas/${empresa.slug}`}
                      className="text-principal no-underline hover:underline"
                    >
                      {empresa.nome}
                    </Link>
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      empresa.vagasAbertas > 0
                        ? 'bg-sucesso-fundo text-sucesso'
                        : 'border border-borda bg-fundo text-suave'
                    }`}
                  >
                    {empresa.vagasAbertas === 1
                      ? '1 vaga aberta'
                      : `${empresa.vagasAbertas} vagas abertas`}
                  </span>
                </div>

                <p className="m-0 line-clamp-2 text-sm leading-relaxed text-suave">
                  {empresa.sobre}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-borda pt-3 text-xs">
                <Link
                  href={`/empresas/${empresa.slug}`}
                  className="font-semibold text-principal no-underline hover:underline"
                >
                  Perfil e história →
                </Link>
                {empresa.vagasAbertas > 0 && (
                  <Link
                    href={`/vagas?empresa=${encodeURIComponent(empresa.slug)}`}
                    className="rounded-lg border border-borda bg-destaque-fundo px-2.5 py-1 font-semibold text-destaque no-underline hover:opacity-90"
                  >
                    Filtrar no mural
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
