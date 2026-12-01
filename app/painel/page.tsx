import Link from 'next/link';
import { redirect } from 'next/navigation';
import { desistirCandidatura } from '@/app/actions/candidaturas';
import { apagarVagaAction } from '@/app/actions/vagas';
import { apagarConta, sair } from '@/app/painel/acoes';
import BotaoArquivar from '@/components/BotaoArquivar';
import BotaoDeApagar from '@/components/BotaoDeApagar';
import SincronizarSessao from '@/components/SincronizarSessao';
import Botao from '@/components/ui/Botao';
import {
  listarArquivadasDoAutor,
  listarCandidaturasDaVaga,
  listarCandidaturasDe,
  listarVagasDoAutor,
} from '@/lib/api';
import { podePublicar } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';

export const metadata = {
  title: 'Painel · Leque de Vagas',
};

export default async function PainelPage() {
  const quem = await usuarioAtual();

  if (!quem) {
    redirect('/entrar');
  }

  if (podePublicar(quem)) {
    const [vagasAtivas, vagasArquivadas] = await Promise.all([
      listarVagasDoAutor(quem.id),
      listarArquivadasDoAutor(quem.id),
    ]);

    const todasDaEmpresa = [...vagasAtivas, ...vagasArquivadas];
    const listasCandidaturas = await Promise.all(
      todasDaEmpresa.map(async (vaga) => ({
        vaga,
        candidaturas: await listarCandidaturasDaVaga(vaga.id),
      })),
    );
    const totalCandidaturas = listasCandidaturas.reduce(
      (acc, item) => acc + item.candidaturas.length,
      0,
    );

    return (
      <div className="space-y-8">
        <SincronizarSessao quem={quem} />
        <div className="flex flex-col justify-between gap-4 border-b border-borda pb-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="m-0 text-3xl font-bold text-principal">
              Painel da empresa — {quem.nome}
            </h1>
            <p className="m-0 mt-1 text-sm text-suave">
              Gerencie vagas ativas, arquivadas, candidaturas e o perfil da{' '}
              <strong className="text-principal">{quem.empresaSlug}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/vagas/nova"
              className="rounded-lg bg-principal px-4 py-2 text-xs font-semibold text-fundo no-underline hover:opacity-90"
            >
              + Publicar vaga
            </Link>
            <Link
              href={`/empresas/${quem.empresaSlug}/editar`}
              className="rounded-lg border border-borda-campo bg-fundo px-4 py-2 text-xs font-semibold text-principal no-underline hover:bg-superficie"
            >
              Editar perfil da empresa
            </Link>
            <form action={sair}>
              <Botao type="submit" variante="secundario" className="px-3 py-2 text-xs">
                Sair
              </Botao>
            </form>
          </div>
        </div>

        <section aria-label="Resumo do painel" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-borda bg-superficie p-5">
            <p className="m-0 text-xs font-medium uppercase text-suave">Vagas ativas</p>
            <p className="m-0 mt-1 text-3xl font-bold text-principal">{vagasAtivas.length}</p>
          </div>
          <div className="rounded-2xl border border-borda bg-superficie p-5">
            <p className="m-0 text-xs font-medium uppercase text-suave">Vagas arquivadas</p>
            <p className="m-0 mt-1 text-3xl font-bold text-suave">{vagasArquivadas.length}</p>
          </div>
          <div className="rounded-2xl border border-borda bg-superficie p-5">
            <p className="m-0 text-xs font-medium uppercase text-suave">Candidaturas recebidas</p>
            <p className="m-0 mt-1 text-3xl font-bold text-sucesso">{totalCandidaturas}</p>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="m-0 text-lg font-bold text-principal">
            Vagas publicadas e ativas ({vagasAtivas.length})
          </h2>

          {vagasAtivas.length === 0 ? (
            <p className="m-0 text-sm text-suave">
              Você não tem vagas ativas publicadas no momento.
            </p>
          ) : (
            <ul className="m-0 list-none divide-y divide-borda p-0">
              {vagasAtivas.map((vaga) => (
                <li
                  key={vaga.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="m-0 text-base font-semibold text-principal">
                      <Link href={`/vagas/${vaga.id}`} className="text-principal no-underline hover:underline">
                        {vaga.titulo}
                      </Link>
                    </h3>
                    <p className="m-0 mt-0.5 text-xs text-suave">
                      {vaga.local} · {vaga.area} · {vaga.senioridade} ·{' '}
                      {new Date(vaga.publicadaEm).toLocaleDateString('pt-BR')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-start gap-2">
                    <Link
                      href={`/vagas/${vaga.id}/editar`}
                      className="rounded-lg border border-borda-campo bg-fundo px-3 py-1.5 text-xs font-medium text-principal no-underline hover:bg-superficie"
                    >
                      Editar
                    </Link>
                    <BotaoArquivar vagaId={vaga.id} arquivada={false} />
                    <BotaoDeApagar
                      acao={apagarVagaAction.bind(null, vaga.id)}
                      pergunta={`Tem certeza que deseja apagar "${vaga.titulo}"?`}
                      enviando="Apagando…"
                      className="px-3 py-1.5 text-xs"
                    >
                      Apagar
                    </BotaoDeApagar>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-4 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="m-0 text-lg font-bold text-principal">
            Vagas arquivadas ({vagasArquivadas.length})
          </h2>

          {vagasArquivadas.length === 0 ? (
            <p className="m-0 text-sm text-suave">Nenhuma vaga arquivada.</p>
          ) : (
            <ul className="m-0 list-none divide-y divide-borda p-0">
              {vagasArquivadas.map((vaga) => (
                <li
                  key={vaga.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="m-0 text-base font-semibold text-principal">
                      <Link href={`/vagas/${vaga.id}`} className="text-principal no-underline hover:underline">
                        {vaga.titulo}
                      </Link>
                    </h3>
                    <p className="m-0 mt-0.5 text-xs text-suave">
                      Arquivada · {vaga.local} · {vaga.area}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-start gap-2">
                    <BotaoArquivar vagaId={vaga.id} arquivada={true} />
                    <BotaoDeApagar
                      acao={apagarVagaAction.bind(null, vaga.id)}
                      pergunta={`Tem certeza que deseja apagar "${vaga.titulo}"?`}
                      enviando="Apagando…"
                      className="px-3 py-1.5 text-xs"
                    >
                      Apagar
                    </BotaoDeApagar>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-4 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="m-0 text-lg font-bold text-principal">
            Candidaturas recebidas ({totalCandidaturas})
          </h2>

          {totalCandidaturas === 0 ? (
            <p className="m-0 text-sm text-suave">
              Nenhuma candidatura recebida ainda nas suas vagas.
            </p>
          ) : (
            <div className="space-y-4">
              {listasCandidaturas
                .filter((item) => item.candidaturas.length > 0)
                .map(({ vaga, candidaturas }) => (
                  <div key={vaga.id} className="space-y-2">
                    <h3 className="m-0 text-sm font-bold text-principal">
                      {vaga.titulo} ({candidaturas.length})
                    </h3>
                    <ul className="m-0 list-none space-y-2 p-0">
                      {candidaturas.map((c) => (
                        <li
                          key={c.id}
                          className="rounded-xl border border-borda bg-fundo p-3.5 text-sm"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <strong className="text-principal">{c.nome}</strong>
                            <span className="text-xs text-suave">
                              {new Date(c.enviadaEm).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                          <p className="m-0 mt-0.5 text-xs text-suave">{c.email}</p>
                          {c.habilidades.length > 0 && (
                            <p className="m-0 mt-1.5 text-xs text-principal">
                              Habilidades: {c.habilidades.join(', ')}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}
        </section>

        <section className="space-y-3 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="m-0 text-lg font-bold text-erro">Conta e privacidade</h2>
          <p className="m-0 text-sm text-suave">
            Para apagar uma conta de empresa, apague antes todas as vagas publicadas por ela.
          </p>
          <BotaoDeApagar
            acao={apagarConta}
            pergunta="Tem certeza que deseja apagar sua conta permanentemente?"
            enviando="Apagando conta…"
            limparSessaoAoConcluir={true}
          >
            Apagar minha conta
          </BotaoDeApagar>
        </section>
      </div>
    );
  }

  // Painel da Candidata
  const candidaturas = await listarCandidaturasDe(quem.id);

  return (
    <div className="space-y-8">
      <SincronizarSessao quem={quem} />
      <div className="flex flex-col justify-between gap-4 border-b border-borda pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="m-0 text-3xl font-bold text-principal">
            Meu painel — {quem.nome}
          </h1>
          <p className="m-0 mt-1 text-sm text-suave">
            Conectada como <strong className="text-principal">{quem.email}</strong> (candidata)
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/vagas"
            className="rounded-lg bg-principal px-4 py-2 text-xs font-semibold text-fundo no-underline hover:opacity-90"
          >
            Explorar vagas
          </Link>
          <form action={sair}>
            <Botao type="submit" variante="secundario" className="px-3 py-2 text-xs">
              Sair
            </Botao>
          </form>
        </div>
      </div>

      <section className="space-y-4 rounded-2xl border border-borda bg-superficie p-6">
        <h2 className="m-0 text-lg font-bold text-principal">
          Minhas candidaturas ({candidaturas.length})
        </h2>

        {candidaturas.length === 0 ? (
          <div className="space-y-2 py-4 text-sm text-suave">
            <p className="m-0">Você ainda não se candidatou a nenhuma vaga.</p>
            <p className="m-0">
              <Link href="/vagas" className="font-semibold text-principal">
                Ver vagas abertas no mural →
              </Link>
            </p>
          </div>
        ) : (
          <ul className="m-0 list-none divide-y divide-borda p-0">
            {candidaturas.map((cand) => (
              <li
                key={cand.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  {cand.vaga ? (
                    <h3 className="m-0 text-base font-semibold text-principal">
                      <Link
                        href={`/vagas/${cand.vaga.id}`}
                        className="text-principal no-underline hover:underline"
                      >
                        {cand.vaga.titulo}
                      </Link>
                    </h3>
                  ) : (
                    <h3 className="m-0 text-base font-semibold text-suave">
                      Vaga removida
                    </h3>
                  )}

                  <p className="m-0 text-xs text-suave">
                    {cand.vaga ? `${cand.vaga.empresa} · ` : ''}
                    Enviada em {new Date(cand.enviadaEm).toLocaleDateString('pt-BR')}
                  </p>

                  {cand.habilidades.length > 0 && (
                    <p className="m-0 text-xs text-principal">
                      Habilidades enviadas: {cand.habilidades.join(', ')}
                    </p>
                  )}
                </div>

                <BotaoDeApagar
                  acao={desistirCandidatura.bind(null, cand.id)}
                  pergunta="Tem certeza que deseja desistir desta candidatura?"
                  enviando="Removendo…"
                  className="px-3 py-1.5 text-xs"
                >
                  Desistir
                </BotaoDeApagar>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3 rounded-2xl border border-borda bg-superficie p-6">
        <h2 className="m-0 text-lg font-bold text-erro">Conta e privacidade</h2>
        <p className="m-0 text-sm text-suave">
          Ao apagar sua conta, seu cadastro e todas as suas candidaturas enviadas são removidos da plataforma.
        </p>
        <BotaoDeApagar
          acao={apagarConta}
          pergunta="Tem certeza que deseja apagar sua conta permanentemente?"
          enviando="Apagando conta…"
          limparSessaoAoConcluir={true}
        >
          Apagar minha conta
        </BotaoDeApagar>
      </section>
    </div>
  );
}
