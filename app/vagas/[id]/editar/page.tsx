import { notFound, redirect } from 'next/navigation';
import { apagarVagaAction } from '@/app/actions/vagas';
import BotaoDeApagar from '@/components/BotaoDeApagar';
import FormularioDeVaga from '@/components/FormularioDeVaga';
import SincronizarSessao from '@/components/SincronizarSessao';
import TrilhaDeNavegacao from '@/components/TrilhaDeNavegacao';
import { buscarVaga } from '@/lib/api';
import { podeEditarVaga } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);
  if (!vaga) return { title: 'Vaga não encontrada · Leque de Vagas' };

  return {
    title: `Editar ${vaga.titulo} · Leque de Vagas`,
  };
}

export default async function EditarVagaPage({ params }: Props) {
  const { id } = await params;
  const [vaga, quem] = await Promise.all([buscarVaga(id), usuarioAtual()]);

  if (!quem) {
    redirect('/entrar');
  }

  if (!vaga) {
    notFound();
  }

  const autorizado = podeEditarVaga(quem, vaga);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <SincronizarSessao quem={quem} />
      <TrilhaDeNavegacao
        itens={[
          { rotulo: 'Início', href: '/' },
          { rotulo: 'Mural', href: '/vagas' },
          { rotulo: vaga.titulo, href: `/vagas/${vaga.id}` },
          { rotulo: 'Editar' },
        ]}
      />

      <div className="space-y-6 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
        <div>
          <h1 className="m-0 text-2xl font-bold text-principal">Editar vaga</h1>
          <p className="m-0 mt-1 text-sm text-suave">
            Empresa: <strong className="text-principal">{vaga.empresa}</strong>
          </p>
        </div>

        {autorizado ? (
          <>
            <FormularioDeVaga modo="editar" vaga={vaga} />

            <div className="space-y-3 border-t border-borda pt-5">
              <h2 className="m-0 text-base font-bold text-erro">Zona de perigo</h2>
              <p className="m-0 text-xs text-suave">
                Apagar a vaga remove também todas as candidaturas vinculadas a ela.
              </p>
              <BotaoDeApagar
                acao={apagarVagaAction.bind(null, vaga.id)}
                pergunta={`Tem certeza que deseja apagar a vaga "${vaga.titulo}"? Esta ação não pode ser desfeita.`}
                enviando="Apagando…"
              >
                Apagar vaga
              </BotaoDeApagar>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-erro bg-fundo p-4 text-sm text-erro">
            Você não tem permissão para editar ou apagar esta vaga. Apenas a conta que a publicou pode alterá-la.
          </div>
        )}
      </div>
    </div>
  );
}
