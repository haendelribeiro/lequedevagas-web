import { notFound, redirect } from 'next/navigation';
import FormularioEditarEmpresa from '@/app/empresas/[slug]/editar/formulario';
import SincronizarSessao from '@/components/SincronizarSessao';
import TrilhaDeNavegacao from '@/components/TrilhaDeNavegacao';
import { buscarEmpresa } from '@/lib/api';
import { podeEditarEmpresa } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) return { title: 'Empresa não encontrada · Leque de Vagas' };

  return {
    title: `Editar ${empresa.nome} · Leque de Vagas`,
  };
}

export default async function EditarEmpresaPage({ params }: Props) {
  const { slug } = await params;
  const [empresa, quem] = await Promise.all([buscarEmpresa(slug), usuarioAtual()]);

  if (!quem) {
    redirect('/entrar');
  }

  if (!empresa) {
    notFound();
  }

  const autorizado = podeEditarEmpresa(quem, empresa.slug);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <SincronizarSessao quem={quem} />
      <TrilhaDeNavegacao
        itens={[
          { rotulo: 'Início', href: '/' },
          { rotulo: 'Empresas', href: '/empresas' },
          { rotulo: empresa.nome, href: `/empresas/${empresa.slug}` },
          { rotulo: 'Editar perfil' },
        ]}
      />

      <div className="space-y-6 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
        <div>
          <h1 className="m-0 text-2xl font-bold text-principal">
            Editar perfil da empresa
          </h1>
          <p className="m-0 mt-1 text-sm text-suave">
            Identificador permanente: <code className="text-principal">{empresa.slug}</code>
          </p>
        </div>

        {autorizado ? (
          <FormularioEditarEmpresa empresa={empresa} />
        ) : (
          <div className="rounded-xl border border-erro bg-fundo p-4 text-sm text-erro">
            Apenas quem representa a empresa <strong>{empresa.nome}</strong> pode editar este perfil.
          </div>
        )}
      </div>
    </div>
  );
}
