'use client';

import { useActionState, useId } from 'react';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import { enviarCandidatura } from '@/app/actions/candidaturas';
import {
  ESTADO_INICIAL,
  HABILIDADES_SUGERIDAS,
  type Estado,
} from '@/lib/tipos';

type Props = {
  vagaId: string;
  nomeCandidata: string;
  emailCandidata: string;
};

export default function FormularioCandidatura({
  vagaId,
  nomeCandidata,
  emailCandidata,
}: Props) {
  const acaoComId = enviarCandidatura.bind(null, vagaId);
  const [estado, acaoDoForm] = useActionState<Estado, FormData>(
    acaoComId,
    ESTADO_INICIAL,
  );
  const idErroHabilidades = useId();

  if (estado.ok) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-borda bg-sucesso-fundo p-5 text-center"
      >
        <p className="m-0 text-sm font-semibold text-sucesso">
          {estado.mensagem}
        </p>
      </div>
    );
  }

  return (
    <form action={acaoDoForm} noValidate className="space-y-4">
      {estado.mensagem && (
        <p
          role="alert"
          className="m-0 rounded-lg border border-erro bg-fundo p-3 text-sm text-erro"
        >
          {estado.mensagem}
        </p>
      )}

      <div className="rounded-xl border border-borda bg-fundo p-3 text-xs text-suave">
        <p className="m-0">
          Candidatando-se como <strong className="text-principal">{nomeCandidata}</strong> ({emailCandidata})
        </p>
      </div>

      <fieldset
        aria-describedby={estado.erros.habilidades ? idErroHabilidades : undefined}
        className="space-y-2.5 rounded-xl border border-borda bg-fundo p-4"
      >
        <legend className="px-1 text-sm font-medium text-principal">
          Suas habilidades para esta vaga (opcional)
        </legend>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {HABILIDADES_SUGERIDAS.map((habilidade) => (
            <label
              key={habilidade}
              className="flex cursor-pointer items-center gap-2 text-sm text-principal"
            >
              <input
                type="checkbox"
                name="habilidades"
                value={habilidade}
                className="h-4 w-4 accent-principal"
              />
              <span>{habilidade}</span>
            </label>
          ))}
        </div>

        {estado.erros.habilidades && (
          <p id={idErroHabilidades} className="m-0 text-sm text-erro">
            {estado.erros.habilidades}
          </p>
        )}
      </fieldset>

      <BotaoDeEnviar enviando="Enviando candidatura…" className="w-full">
        Enviar candidatura
      </BotaoDeEnviar>
    </form>
  );
}
