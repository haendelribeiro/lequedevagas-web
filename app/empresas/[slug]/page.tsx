import { notFound } from 'next/navigation';
import AbasDaEmpresa from '@/components/AbasDaEmpresa';
import BotaoEditarEmpresaLink from '@/components/BotaoEditarEmpresaLink';
import TrilhaDeNavegacao from '@/components/TrilhaDeNavegacao';
import { buscarEmpresa, listarEmpresas, listarVagasDaEmpresa } from '@/lib/api';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const empresas = await listarEmpresas();
  return empresas.map((empresa) => ({ slug: empresa.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) return { title: 'Empresa não encontrada · Leque de Vagas' };

  return {
    title: `${empresa.nome} · Perfil e vagas`,
    description: empresa.sobre.slice(0, 160),
  };
}

export default async function EmpresaPage({ params }: Props) {
  const { slug } = await params;
  const [empresa, vagas] = await Promise.all([
    buscarEmpresa(slug),
    listarVagasDaEmpresa(slug),
  ]);

  if (!empresa) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <TrilhaDeNavegacao
        itens={[
          { rotulo: 'Início', href: '/' },
          { rotulo: 'Empresas', href: '/empresas' },
          { rotulo: empresa.nome },
        ]}
      />

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-borda bg-superficie p-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="m-0 text-2xl font-bold text-principal sm:text-3xl">
            {empresa.nome}
          </h1>
          <p className="m-0 mt-1 text-sm text-suave">{empresa.site}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={empresa.site}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-borda-campo bg-fundo px-4 py-2 text-xs font-semibold text-principal no-underline hover:bg-superficie"
          >
            Site oficial →
          </a>
          <BotaoEditarEmpresaLink slug={empresa.slug} />
        </div>
      </div>

      <AbasDaEmpresa empresa={empresa} vagas={vagas} />
    </div>
  );
}
