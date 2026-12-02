'use client';

import Link from 'next/link';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AcoesContatoCandidata from '@/components/AcoesContatoCandidata';
import BotaoArquivar from '@/components/BotaoArquivar';
import FormularioCandidatura from '@/components/FormularioCandidatura';
import type { Quem } from '@/lib/sessao';
import type { Candidatura } from '@/lib/tipos';

type ContextoVaga = {
  quem: Quem | null;
  donaDaVaga: boolean;
  candidata: boolean;
  jaCandidatada: boolean;
  candidaturasRecebidas: Candidatura[];
};

const VagaContexto = createContext<ContextoVaga | null | undefined>(undefined);

export function VagaContextoProvider({
  vagaId,
  children,
}: {
  vagaId: string;
  children: React.ReactNode;
}) {
  const [dados, setDados] = useState<ContextoVaga | null | undefined>(undefined);

  const carregar = useCallback(() => {
    fetch(`/api/vagas/${encodeURIComponent(vagaId)}/contexto`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: ContextoVaga | null) => setDados(json))
      .catch(() => setDados(null));
  }, [vagaId]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return <VagaContexto.Provider value={dados}>{children}</VagaContexto.Provider>;
}

export function AcoesDonaDaVaga({
  vagaId,
  arquivada,
}: {
  vagaId: string;
  arquivada: boolean;
}) {
  const contexto = useContext(VagaContexto);
  if (!contexto?.donaDaVaga) return null;

  return (
    <>
      <Link
        href={`/vagas/${vagaId}/editar`}
        className="rounded-lg border border-borda-campo bg-fundo px-3 py-1.5 text-xs font-medium text-principal no-underline hover:bg-superficie"
      >
        Editar
      </Link>
      <BotaoArquivar vagaId={vagaId} arquivada={arquivada} />
    </>
  );
}

export function ListaCandidaturasDona() {
  const contexto = useContext(VagaContexto);
  if (!contexto?.donaDaVaga) return null;

  return (
    <div className="space-y-3 border-t border-borda pt-5">
      <h2 className="m-0 text-base font-bold text-principal">
        Candidaturas recebidas ({contexto.candidaturasRecebidas.length})
      </h2>
      {contexto.candidaturasRecebidas.length === 0 ? (
        <p className="m-0 text-sm text-suave">
          Nenhuma candidatura enviada para esta vaga até o momento.
        </p>
      ) : (
        <ul className="m-0 list-none space-y-2.5 p-0">
          {contexto.candidaturasRecebidas.map((cand) => (
            <li
              key={cand.id}
              className="space-y-1.5 rounded-xl border border-borda bg-fundo p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm text-principal">{cand.nome}</strong>
                <span className="text-xs text-suave">
                  {new Date(cand.enviadaEm).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <AcoesContatoCandidata email={cand.email} nome={cand.nome} />
              {cand.habilidades.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cand.habilidades.map((hab) => (
                    <span
                      key={hab}
                      className="rounded border border-borda bg-superficie px-2 py-0.5 text-[11px] text-principal"
                    >
                      {hab}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PainelCandidaturaVaga({
  vagaId,
  arquivada,
  textoDaVaga = '',
}: {
  vagaId: string;
  arquivada: boolean;
  textoDaVaga?: string;
}) {
  const contexto = useContext(VagaContexto);

  if (arquivada) {
    return (
      <p className="m-0 text-sm text-suave">
        Esta vaga foi arquivada pela empresa e não está recebendo candidaturas.
      </p>
    );
  }

  if (contexto === undefined) {
    return (
      <p className="m-0 text-sm text-suave">Verificando sessão…</p>
    );
  }

  if (!contexto?.quem) {
    return (
      <div className="flex flex-col gap-4 text-sm text-suave">
        <p className="leading-relaxed">
          Entre com sua conta de candidata ou crie uma conta gratuita para se candidatar a esta vaga.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/entrar"
            className="rounded-lg bg-acao px-4 py-2 text-xs font-semibold text-sobre-acao no-underline shadow-xs hover:opacity-90"
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className="rounded-lg border border-borda-campo bg-campo px-4 py-2 text-xs font-semibold text-principal no-underline hover:bg-superficie-hover"
          >
            Criar conta
          </Link>
        </div>
      </div>
    );
  }

  if (!contexto.candidata) {
    return (
      <p className="text-sm leading-relaxed text-suave">
        Você está conectado com uma conta de <strong>empresa</strong> ({contexto.quem.nome}). Apenas contas de candidata podem enviar candidaturas.
      </p>
    );
  }

  if (contexto.jaCandidatada) {
    return (
      <div className="flex flex-col gap-2 rounded-xl border border-borda bg-sucesso-fundo p-4 text-sucesso">
        <p className="text-sm font-semibold">Você já se candidatou a esta vaga.</p>
        <p className="text-xs">
          Acompanhe ou gerencie suas candidaturas em{' '}
          <Link href="/painel" className="font-semibold text-sucesso underline">
            Meu painel
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <FormularioCandidatura
      vagaId={vagaId}
      nomeCandidata={contexto.quem.nome}
      emailCandidata={contexto.quem.email}
      textoDaVaga={textoDaVaga}
    />
  );
}
