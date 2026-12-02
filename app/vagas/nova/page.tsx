import Link from 'next/link';
import { redirect } from 'next/navigation';
import FormularioDeVaga from '@/components/FormularioDeVaga';
import SincronizarSessao from '@/components/SincronizarSessao';
import TrilhaDeNavegacao from '@/components/TrilhaDeNavegacao';
import { podePublicar } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';

export const metadata = {
  title: 'Publicar nova vaga · Leque de Vagas',
};

export default async function NovaVagaPage() {
  const quem = await usuarioAtual();

  if (!quem) {
    redirect('/entrar');
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <SincronizarSessao quem={quem} />
      <TrilhaDeNavegacao
        itens={[
          { rotulo: 'Início', href: '/' },
          { rotulo: 'Painel', href: '/painel' },
          { rotulo: 'Publicar vaga' },
        ]}
      />

      <div className="space-y-6 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
        <div>
          <h1 className="m-0 text-2xl font-bold text-principal">Publicar nova vaga</h1>
          {podePublicar(quem) ? (
            <p className="m-0 mt-1 text-sm text-suave">
              A vaga será publicada automaticamente pela empresa{' '}
              <strong className="text-principal">{quem.empresaSlug}</strong>.
            </p>
          ) : (
            <p className="m-0 mt-1 text-sm text-erro">
              Sua conta atual ({quem.papel}) não tem permissão para publicar vagas.
            </p>
          )}
        </div>

        {podePublicar(quem) ? (
          <FormularioDeVaga modo="criar" />
        ) : (
          <div className="rounded-xl border border-erro bg-fundo p-4 text-sm text-erro">
            Apenas contas do tipo <strong>empresa</strong> podem publicar novas vagas.{' '}
            <Link href="/vagas" className="font-semibold text-principal">
              Voltar ao mural
            </Link>
            .
          </div>
        )}
      </div>
    </div>
  );
}
