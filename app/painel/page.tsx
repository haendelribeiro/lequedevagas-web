import Link from 'next/link';
import { redirect } from 'next/navigation';
import { desistirCandidatura } from '@/app/actions/candidaturas';
import { apagarVagaAction } from '@/app/actions/vagas';
import { apagarConta, sair } from '@/app/painel/acoes';
import BotaoArquivar from '@/components/BotaoArquivar';
import BotaoDeApagar from '@/components/BotaoDeApagar';
import ModalVagasSalvas from '@/components/ModalVagasSalvas';
import PainelCandidaturasEmpresa from '@/components/PainelCandidaturasEmpresa';
import SincronizarSessao from '@/components/SincronizarSessao';
import Botao from '@/components/ui/Botao';
import {
  listarArquivadasDoAutor,
  listarCandidaturasDaVaga,
  listarCandidaturasDe,
  listarVagas,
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
              className="rounded-lg bg-acao px-4 py-2 text-xs font-semibold text-sobre-acao no-underline shadow-xs hover:opacity-90"
            >
              + Publicar vaga
            </Link>
            <Link
              href={`/empresas/${quem.empresaSlug}/editar`}
              className="rounded-lg border border-borda-campo bg-campo px-4 py-2 text-xs font-semibold text-principal no-underline hover:bg-superficie-hover"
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
                    <p className="m-0 mt-0.5 flex flex-wrap items-center gap-2 text-xs text-suave">
                      <span className="rounded-full bg-aviso-fundo px-2 py-0.5 font-medium text-aviso">
                        Arquivada
                      </span>
                      <span>
                        {vaga.local} · {vaga.area}
                      </span>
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

        <PainelCandidaturasEmpresa
          empresaSlug={quem.empresaSlug ?? 'empresa'}
          listas={listasCandidaturas}
        />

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
  const [candidaturas, todasVagas] = await Promise.all([
    listarCandidaturasDe(quem.id),
    listarVagas({ arquivada: 'todas', porPagina: 50 }),
  ]);

  const vagasPorId = new Map(todasVagas.map((vaga) => [vaga.id, vaga]));
  const vagasAbertas = todasVagas.filter((vaga) => !vaga.arquivada);
  const candidaturasEmVagasAbertas = candidaturas.filter((cand) => {
    if (!cand.vaga) return false;
    const vagaCompleta = vagasPorId.get(cand.vaga.id);
    return vagaCompleta ? !vagaCompleta.arquivada : false;
  }).length;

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
          <ModalVagasSalvas todasVagas={vagasAbertas} />
          <Link
            href="/vagas"
            className="rounded-lg bg-acao px-4 py-2 text-xs font-semibold text-sobre-acao no-underline shadow-xs hover:opacity-90"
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

      <section aria-label="Resumo do painel" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-borda bg-superficie p-5">
          <p className="m-0 text-xs font-medium uppercase text-suave">
            Candidaturas enviadas
          </p>
          <p className="m-0 mt-1 text-3xl font-bold text-principal">{candidaturas.length}</p>
        </div>
        <div className="rounded-2xl border border-borda bg-superficie p-5">
          <p className="m-0 text-xs font-medium uppercase text-suave">
            Em vagas abertas
          </p>
          <p className="m-0 mt-1 text-3xl font-bold text-sucesso">
            {candidaturasEmVagasAbertas}
          </p>
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-borda bg-destaque-fundo p-5">
          <div>
            <p className="m-0 text-xs font-medium uppercase text-destaque">
              Para quem está começando
            </p>
            <p className="m-0 mt-1 text-sm text-principal">
              Acesse direto as vagas que aceitam iniciante.
            </p>
          </div>
          <Link
            href="/vagas?iniciante=true"
            className="inline-flex w-fit items-center rounded-lg bg-acao px-3 py-1.5 text-xs font-semibold text-sobre-acao no-underline hover:opacity-90"
          >
            Vagas para iniciante →
          </Link>
        </div>
      </section>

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
            {candidaturas.map((cand) => {
              const vagaCompleta = cand.vaga ? vagasPorId.get(cand.vaga.id) : undefined;
              return (
                <li
                  key={cand.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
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

                      {vagaCompleta?.arquivada && (
                        <span className="rounded-full bg-aviso-fundo px-2 py-0.5 text-[11px] font-medium text-aviso">
                          Vaga arquivada pela empresa
                        </span>
                      )}
                    </div>

                    <p className="m-0 text-xs text-suave">
                      {cand.vaga ? `${cand.vaga.empresa} · ` : ''}
                      {vagaCompleta
                        ? `${vagaCompleta.area} · ${vagaCompleta.senioridade} · `
                        : ''}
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
              );
            })}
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
