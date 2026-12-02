import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import EstatisticasMercado from '@/components/EstatisticasMercado';
import Filtros from '@/components/Filtros';
import ModalVagasSalvas from '@/components/ModalVagasSalvas';
import MuralDeVagas from '@/components/MuralDeVagas';
import PaginacaoVagas from '@/components/PaginacaoVagas';
import {
  buscarNumeros,
  listarEmpresas,
  listarVagas,
  listarVagasPaginadas,
} from '@/lib/api';
import { podePublicar } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';

type Props = {
  searchParams: Promise<{
    busca?: string;
    area?: string;
    senioridade?: string;
    empresa?: string;
    iniciante?: string;
    pagina?: string;
    porPagina?: string;
  }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const partes: string[] = [];
  if (params.area?.trim()) partes.push(params.area.trim());
  if (params.senioridade?.trim()) partes.push(params.senioridade.trim());
  if (params.iniciante === 'true') partes.push('Aceita iniciante');
  if (params.busca?.trim()) partes.push(`"${params.busca.trim()}"`);

  const titulo =
    partes.length > 0
      ? `Vagas: ${partes.join(' · ')} · Leque de Vagas`
      : 'Mural de vagas · Leque de Vagas';

  return {
    title: titulo,
    description:
      'Vagas de tecnologia filtradas por área, senioridade, empresa e acolhimento a iniciantes.',
  };
}

function calcularPorPagina(valor?: string): number {
  const numero = parseInt(valor || '6', 10);
  if (numero === 12 || numero === 24) return numero;
  return 6;
}

export default async function MuralDeVagasPage({ searchParams }: Props) {
  const params = await searchParams;
  const busca = params.busca?.trim() || undefined;
  const area = params.area?.trim() || undefined;
  const senioridade = params.senioridade?.trim() || undefined;
  const empresa = params.empresa?.trim() || undefined;
  const iniciante = params.iniciante === 'true' ? true : undefined;
  const paginaAtual = Math.max(1, parseInt(params.pagina || '1', 10) || 1);
  const porPagina = calcularPorPagina(params.porPagina);

  const [paginado, numeros, todasAbertas, empresas, quem] = await Promise.all([
    listarVagasPaginadas({
      busca,
      area,
      senioridade,
      empresa,
      iniciante,
      arquivada: 'false',
      pagina: paginaAtual,
      porPagina,
    }),
    buscarNumeros(),
    listarVagas({ arquivada: 'false', porPagina: 50 }),
    listarEmpresas(),
    usuarioAtual(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-borda pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="m-0 text-3xl font-bold text-principal">Mural de vagas</h1>
          <p className="m-0 mt-1 text-sm text-suave">
            Filtros sincronizados na URL para compartilhar oportunidades de entrada em tecnologia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ModalVagasSalvas todasVagas={todasAbertas} />
          {podePublicar(quem) && (
            <Link
              href="/vagas/nova"
              className="rounded-lg bg-acao px-4 py-2 text-xs font-semibold text-sobre-acao no-underline shadow-xs hover:opacity-90 sm:text-sm"
            >
              + Publicar vaga
            </Link>
          )}
        </div>
      </div>

      <EstatisticasMercado
        numeros={numeros}
        areaSelecionada={area}
        senioridadeSelecionada={senioridade}
        modo="compacto"
      />

      <Suspense
        fallback={
          <div className="h-28 rounded-2xl border border-borda bg-superficie motion-safe:animate-pulse" />
        }
      >
        <Filtros empresas={empresas} />
      </Suspense>

      <MuralDeVagas
        vagas={paginado.vagas}
        totalFiltradas={paginado.total}
        aceitamIniciante={numeros.aceitamIniciante}
        quem={quem}
      />

      <PaginacaoVagas
        paginaAtual={paginaAtual}
        totalPaginas={paginado.totalPaginas}
        parametrosAtuais={{
          busca,
          area,
          senioridade,
          empresa,
          iniciante: params.iniciante,
          porPagina: porPagina !== 6 ? String(porPagina) : undefined,
        }}
      />
    </div>
  );
}
