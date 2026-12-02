import Link from 'next/link';
import { notFound } from 'next/navigation';
import BotaoCompartilhar from '@/components/BotaoCompartilhar';
import BotaoFavorito from '@/components/BotaoFavorito';
import DescricaoDaVaga from '@/components/DescricaoDaVaga';
import TrilhaDeNavegacao from '@/components/TrilhaDeNavegacao';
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

  const jsonLd = vaga.arquivada
    ? null
    : {
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: vaga.titulo,
        description: vaga.descricao,
        datePosted: vaga.publicadaEm,
        occupationalCategory: vaga.area,
        experienceRequirements: vaga.aceitaIniciante
          ? `${vaga.senioridade} — Aceita iniciantes`
          : vaga.senioridade,
        hiringOrganization: {
          '@type': 'Organization',
          name: empresa?.nome ?? vaga.empresa,
          ...(empresa?.site ? { sameAs: empresa.site } : {}),
        },
        ...(vaga.local.toLowerCase().includes('remoto')
          ? { jobLocationType: 'TELECOMMUTE' }
          : {}),
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: vaga.local,
            addressCountry: 'BR',
          },
        },
      };

  return (
    <VagaContextoProvider vagaId={vaga.id}>
      <div className="mx-auto max-w-4xl space-y-6">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <TrilhaDeNavegacao
        itens={[
          { rotulo: 'Início', href: '/' },
          { rotulo: 'Mural de vagas', href: '/vagas' },
          { rotulo: vaga.titulo },
        ]}
      />

      {vaga.arquivada && (
        <div
          role="status"
          className="rounded-xl border border-borda bg-aviso-fundo p-4 text-sm text-aviso"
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
          <span className="rounded-lg border border-borda bg-campo px-3 py-1 text-principal">
            Local: {vaga.local}
          </span>
          <span className="rounded-lg border border-borda bg-campo px-3 py-1 text-principal">
            Área: {vaga.area}
          </span>
          <span className="rounded-lg border border-borda bg-campo px-3 py-1 text-principal">
            Senioridade: {vaga.senioridade}
          </span>
          <span className="rounded-lg border border-borda bg-campo px-3 py-1 text-suave">
            Publicada em {new Date(vaga.publicadaEm).toLocaleDateString('pt-BR')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 rounded-2xl border border-borda bg-superficie p-6 lg:col-span-2">
          <div className="flex flex-col gap-3">
            <h2 className="border-b border-borda pb-2 text-lg font-bold text-principal">
              Sobre a vaga
            </h2>
            <DescricaoDaVaga texto={vaga.descricao} />
          </div>

          {empresa && (
            <div className="flex flex-col gap-2 border-t border-borda pt-5">
              <h2 className="text-base font-bold text-principal">
                Sobre a {empresa.nome}
              </h2>
              <p className="text-sm leading-relaxed text-suave">{empresa.sobre}</p>
              <p className="pt-1 text-sm">
                <Link href={`/empresas/${empresa.slug}`} className="font-semibold text-destaque hover:underline">
                  Ver perfil completo e vagas da empresa →
                </Link>
              </p>
            </div>
          )}

          <ListaCandidaturasDona />
        </div>

        <aside className="flex flex-col gap-4 self-start rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-lg font-bold text-principal">Candidatura</h2>
          <PainelCandidaturaVaga
            vagaId={vaga.id}
            arquivada={vaga.arquivada}
            textoDaVaga={`${vaga.titulo}\n${vaga.descricao}`}
          />
        </aside>
      </div>
      </div>
    </VagaContextoProvider>
  );
}
