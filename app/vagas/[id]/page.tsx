import Link from 'next/link';
import { notFound } from 'next/navigation';
import BotaoCompartilhar from '@/components/BotaoCompartilhar';
import BotaoFavorito from '@/components/BotaoFavorito';
import DescricaoDaVaga from '@/components/DescricaoDaVaga';
import {
  AcoesDonaDaVaga,
  ListaCandidaturasDona,
  PainelCandidaturaVaga,
  VagaContextoProvider,
} from '@/components/VagaSessaoPainel';
import { buscarEmpresa, buscarVaga, listarVagas } from '@/lib/api';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const vagas = await listarVagas({ porPagina: 40 });
  return vagas.map((vaga) => ({ id: vaga.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);
  if (!vaga) return { title: 'Vaga não encontrada · Leque de Vagas' };

  return {
    title: `${vaga.titulo} em ${vaga.empresa} · Leque de Vagas`,
    description: vaga.descricao.slice(0, 160),
  };
}

export default async function DetalheVagaPage({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) {
    notFound();
  }

  const empresa = await buscarEmpresa(vaga.empresaSlug);

  return (
    <VagaContextoProvider vagaId={vaga.id}>
      <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/vagas" className="inline-block text-sm text-suave hover:text-principal">
        ← Voltar ao mural de vagas
      </Link>

      {vaga.arquivada && (
        <div
          role="status"
          className="rounded-xl border border-borda-campo bg-superficie p-4 text-sm text-principal"
        >
          Esta vaga está <strong>arquivada</strong>. Ela não aparece no mural público e não aceita novas candidaturas.
        </div>
      )}

      <div className="space-y-4 rounded-2xl border border-borda bg-superficie p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/empresas/${vaga.empresaSlug}`}
            className="text-sm font-semibold text-principal"
          >
            {vaga.empresa}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {vaga.aceitaIniciante && (
              <span className="rounded-full bg-sucesso-fundo px-3 py-1 text-xs font-medium text-sucesso">
                Aceita iniciante
              </span>
            )}
            <BotaoCompartilhar vagaId={vaga.id} titulo={vaga.titulo} empresa={vaga.empresa} />
            <BotaoFavorito vagaId={vaga.id} titulo={vaga.titulo} />
            <AcoesDonaDaVaga vagaId={vaga.id} arquivada={vaga.arquivada} />
          </div>
        </div>

        <h1 className="m-0 text-2xl font-bold text-principal sm:text-3xl">
          {vaga.titulo}
        </h1>

        <div className="flex flex-wrap gap-2 text-xs text-suave">
          <span className="rounded-lg border border-borda bg-fundo px-3 py-1 text-principal">
            Local: {vaga.local}
          </span>
          <span className="rounded-lg border border-borda bg-fundo px-3 py-1 text-principal">
            Área: {vaga.area}
          </span>
          <span className="rounded-lg border border-borda bg-fundo px-3 py-1 text-principal">
            Senioridade: {vaga.senioridade}
          </span>
          <span className="rounded-lg border border-borda bg-fundo px-3 py-1 text-suave">
            Publicada em {new Date(vaga.publicadaEm).toLocaleDateString('pt-BR')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 rounded-2xl border border-borda bg-superficie p-6 lg:col-span-2">
          <div>
            <h2 className="m-0 border-b border-borda pb-2 text-lg font-bold text-principal">
              Sobre a vaga
            </h2>
            <div className="pt-3">
              <DescricaoDaVaga texto={vaga.descricao} />
            </div>
          </div>

          {empresa && (
            <div className="space-y-2 border-t border-borda pt-5">
              <h2 className="m-0 text-base font-bold text-principal">
                Sobre a {empresa.nome}
              </h2>
              <p className="m-0 text-sm leading-relaxed text-suave">{empresa.sobre}</p>
              <p className="m-0 pt-1 text-sm">
                <Link href={`/empresas/${empresa.slug}`} className="font-medium text-principal">
                  Ver perfil completo e vagas da empresa →
                </Link>
              </p>
            </div>
          )}

          <ListaCandidaturasDona />
        </div>

        <aside className="rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="m-0 mb-4 text-lg font-bold text-principal">Candidatura</h2>
          <PainelCandidaturaVaga vagaId={vaga.id} arquivada={vaga.arquivada} />
        </aside>
      </div>
      </div>
    </VagaContextoProvider>
  );
}
