'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useId, useTransition } from 'react';
import Botao from '@/components/ui/Botao';
import { AREAS, SENIORIDADES } from '@/lib/tipos';

export default function Filtros() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const buscaInicial = searchParams.get('busca') ?? '';
  const areaInicial = searchParams.get('area') ?? '';
  const senioridadeInicial = searchParams.get('senioridade') ?? '';
  const inicianteInicial = searchParams.get('iniciante') === 'true';

  const buscaId = useId();
  const senioridadeId = useId();
  const inicianteId = useId();

  function atualizarUrl(novos: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('pagina');

    for (const [chave, valor] of Object.entries(novos)) {
      if (valor === null || valor === '') {
        params.delete(chave);
      } else {
        params.set(chave, valor);
      }
    }

    const query = params.toString();
    startTransition(() => {
      router.push(query ? `/vagas?${query}` : '/vagas');
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const valor = String(dados.get('busca') ?? '').trim();
    atualizarUrl({ busca: valor || null });
  }

  function limparFiltros() {
    startTransition(() => {
      router.push('/vagas');
    });
  }

  return (
    <section
      aria-label="Filtros do mural de vagas"
      className="space-y-4 rounded-2xl border border-borda bg-superficie p-4 sm:p-5"
    >
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label htmlFor={buscaId} className="sr-only">
            Buscar vaga
          </label>
          <input
            key={`busca-${buscaInicial}`}
            id={buscaId}
            type="search"
            name="busca"
            aria-label="Buscar vaga"
            defaultValue={buscaInicial}
            placeholder="Buscar por título ou empresa…"
            className="w-full rounded-lg border border-borda-campo bg-fundo px-3 py-2.5 text-sm text-principal placeholder:text-suave"
          />
        </div>

        <div>
          <label htmlFor={senioridadeId} className="sr-only">
            Filtrar por senioridade
          </label>
          <select
            id={senioridadeId}
            name="senioridade"
            aria-label="Filtrar por senioridade"
            value={senioridadeInicial}
            onChange={(e) => atualizarUrl({ senioridade: e.target.value || null })}
            className="w-full rounded-lg border border-borda-campo bg-fundo px-3 py-2.5 text-sm text-principal"
          >
            <option value="">Todas as senioridades</option>
            {SENIORIDADES.map((nivel) => (
              <option key={nivel} value={nivel}>
                {nivel}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <Botao type="submit" disabled={isPending} className="flex-1">
            {isPending ? 'Filtrando…' : 'Buscar'}
          </Botao>
          {(buscaInicial || areaInicial || senioridadeInicial || inicianteInicial) && (
            <Botao variante="secundario" onClick={limparFiltros} disabled={isPending}>
              Limpar
            </Botao>
          )}
        </div>
      </form>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filtrar por área" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={areaInicial === ''}
            onClick={() => atualizarUrl({ area: null })}
            className="cursor-pointer rounded-full border border-borda bg-fundo px-3 py-1.5 text-xs text-suave transition-colors hover:border-borda-campo aria-pressed:border-principal aria-pressed:bg-principal aria-pressed:font-semibold aria-pressed:text-fundo"
          >
            Todas
          </button>
          {AREAS.map((area) => {
            const ativa = areaInicial === area;
            return (
              <button
                key={area}
                type="button"
                aria-pressed={ativa}
                onClick={() => atualizarUrl({ area: ativa ? null : area })}
                className="cursor-pointer rounded-full border border-borda bg-fundo px-3 py-1.5 text-xs text-suave transition-colors hover:border-borda-campo aria-pressed:border-principal aria-pressed:bg-principal aria-pressed:font-semibold aria-pressed:text-fundo"
              >
                {area}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <input
            id={inicianteId}
            type="checkbox"
            checked={inicianteInicial}
            onChange={(e) => atualizarUrl({ iniciante: e.target.checked ? 'true' : null })}
            className="h-4 w-4 accent-principal"
          />
          <label htmlFor={inicianteId} className="cursor-pointer text-sm text-principal">
            Só aceita iniciante
          </label>
        </div>
      </div>
    </section>
  );
}
