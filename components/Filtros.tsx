'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useId, useTransition } from 'react';
import Botao from '@/components/ui/Botao';
import { AREAS, SENIORIDADES, type Empresa } from '@/lib/tipos';

type Props = {
  empresas?: Empresa[];
};

const OPCOES_POR_PAGINA = ['6', '12', '24'] as const;

export default function Filtros({ empresas = [] }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const buscaInicial = searchParams.get('busca') ?? '';
  const areaInicial = searchParams.get('area') ?? '';
  const senioridadeInicial = searchParams.get('senioridade') ?? '';
  const empresaInicial = searchParams.get('empresa') ?? '';
  const inicianteInicial = searchParams.get('iniciante') === 'true';
  const porPaginaInicial = searchParams.get('porPagina') ?? '6';

  const buscaId = useId();
  const senioridadeId = useId();
  const empresaId = useId();
  const porPaginaId = useId();
  const inicianteId = useId();

  const empresasOrdenadas = [...empresas].sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR'),
  );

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

  const nomeEmpresaAtiva =
    empresas.find((emp) => emp.slug === empresaInicial)?.nome ?? empresaInicial;

  const filtrosAtivos: { chave: string; rotulo: string }[] = [];
  if (buscaInicial) filtrosAtivos.push({ chave: 'busca', rotulo: `Busca: "${buscaInicial}"` });
  if (areaInicial) filtrosAtivos.push({ chave: 'area', rotulo: `Área: ${areaInicial}` });
  if (senioridadeInicial)
    filtrosAtivos.push({ chave: 'senioridade', rotulo: `Senioridade: ${senioridadeInicial}` });
  if (empresaInicial)
    filtrosAtivos.push({ chave: 'empresa', rotulo: `Empresa: ${nomeEmpresaAtiva}` });
  if (inicianteInicial) filtrosAtivos.push({ chave: 'iniciante', rotulo: 'Só aceita iniciante' });

  return (
    <section
      aria-label="Filtros do mural de vagas"
      className="space-y-4 rounded-2xl border border-borda bg-superficie p-4 sm:p-5"
    >
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6"
      >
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
            placeholder="Buscar por título ou descrição…"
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

        <div>
          <label htmlFor={empresaId} className="sr-only">
            Filtrar por empresa
          </label>
          <select
            id={empresaId}
            name="empresa"
            aria-label="Filtrar por empresa"
            value={empresaInicial}
            onChange={(e) => atualizarUrl({ empresa: e.target.value || null })}
            className="w-full rounded-lg border border-borda-campo bg-fundo px-3 py-2.5 text-sm text-principal"
          >
            <option value="">Todas as empresas</option>
            {empresasOrdenadas.map((emp) => (
              <option key={emp.slug} value={emp.slug}>
                {emp.nome}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={porPaginaId} className="sr-only">
            Vagas por página
          </label>
          <select
            id={porPaginaId}
            name="porPagina"
            aria-label="Vagas por página"
            value={
              OPCOES_POR_PAGINA.includes(
                porPaginaInicial as (typeof OPCOES_POR_PAGINA)[number],
              )
                ? porPaginaInicial
                : '6'
            }
            onChange={(e) =>
              atualizarUrl({ porPagina: e.target.value === '6' ? null : e.target.value })
            }
            className="w-full rounded-lg border border-borda-campo bg-fundo px-3 py-2.5 text-sm text-principal"
          >
            <option value="6">6 por página</option>
            <option value="12">12 por página</option>
            <option value="24">24 por página</option>
          </select>
        </div>

        <div className="flex gap-2">
          <Botao type="submit" disabled={isPending} className="flex-1">
            {isPending ? 'Filtrando…' : 'Buscar'}
          </Botao>
          {(filtrosAtivos.length > 0 || porPaginaInicial !== '6') && (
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
            className="cursor-pointer rounded-full border border-borda bg-fundo px-3 py-1.5 text-xs text-suave transition-colors hover:border-borda-campo aria-pressed:border-destaque aria-pressed:bg-destaque aria-pressed:font-semibold aria-pressed:text-sobre-destaque"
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
                className="cursor-pointer rounded-full border border-borda bg-fundo px-3 py-1.5 text-xs text-suave transition-colors hover:border-borda-campo aria-pressed:border-destaque aria-pressed:bg-destaque aria-pressed:font-semibold aria-pressed:text-sobre-destaque"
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
            className="h-4 w-4 accent-destaque"
          />
          <label htmlFor={inicianteId} className="cursor-pointer text-sm text-principal">
            Só aceita iniciante
          </label>
        </div>
      </div>

      {filtrosAtivos.length > 0 && (
        <div
          aria-label="Filtros ativos"
          className="flex flex-wrap items-center gap-2 border-t border-borda pt-3 text-xs"
        >
          <span className="font-medium text-suave">Filtros ativos:</span>
          {filtrosAtivos.map((item) => (
            <button
              key={item.chave}
              type="button"
              onClick={() => atualizarUrl({ [item.chave]: null })}
              aria-label={`Remover filtro ${item.rotulo}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-borda bg-destaque-fundo px-2.5 py-1 font-medium text-destaque transition hover:opacity-85"
            >
              <span>{item.rotulo}</span>
              <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
