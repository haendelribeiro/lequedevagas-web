import { Suspense } from 'react';
import Link from 'next/link';
import EstatisticasMercado from '@/components/EstatisticasMercado';
import Filtros from '@/components/Filtros';
import ModalVagasSalvas from '@/components/ModalVagasSalvas';
import MuralDeVagas from '@/components/MuralDeVagas';
import PaginacaoVagas from '@/components/PaginacaoVagas';
import { buscarNumeros, listarVagas, listarVagasPaginadas } from '@/lib/api';
import { podePublicar } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';

export const metadata = {
  title: 'Mural de vagas · Leque de Vagas',
  description:
    'Vagas de tecnologia filtradas por área, senioridade e acolhimento a iniciantes.',
};

const POR_PAGINA = 6;

type Props = {
  searchParams: Promise<{
    busca?: string;
    area?: string;
    senioridade?: string;
    iniciante?: string;
    pagina?: string;
  }>;
};

export default async function MuralDeVagasPage({ searchParams }: Props) {
  const params = await searchParams;
  const busca = params.busca?.trim() || undefined;
  const area = params.area?.trim() || undefined;
  const senioridade = params.senioridade?.trim() || undefined;
  const iniciante = params.iniciante === 'true' ? true : undefined;
  const paginaAtual = Math.max(1, parseInt(params.pagina || '1', 10) || 1);

  const [paginado, numeros, todasAbertas, quem] = await Promise.all([
    listarVagasPaginadas({
      busca,
      area,
      senioridade,
      iniciante,
      arquivada: 'false',
      pagina: paginaAtual,
      porPagina: POR_PAGINA,
    }),
    buscarNumeros(),
    listarVagas({ arquivada: 'false', porPagina: 50 }),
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
              className="rounded-lg bg-principal px-4 py-2 text-xs font-semibold text-fundo no-underline hover:opacity-90 sm:text-sm"
            >
              + Publicar vaga
            </Link>
          )}
        </div>
      </div>

      <EstatisticasMercado numeros={numeros} areaSelecionada={area} />

      <Suspense
        fallback={
          <div className="h-28 rounded-2xl border border-borda bg-superficie motion-safe:animate-pulse" />
        }
      >
        <Filtros />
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
          iniciante: params.iniciante,
        }}
      />
    </div>
  );
}
