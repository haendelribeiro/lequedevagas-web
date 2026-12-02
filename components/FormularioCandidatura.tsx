'use client';

import { useActionState, useId, useMemo, useState } from 'react';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import { enviarCandidatura } from '@/app/actions/candidaturas';
import {
  ESTADO_INICIAL,
  HABILIDADES_SUGERIDAS,
  type Estado,
} from '@/lib/tipos';
import { extrairHabilidadesCitadas } from '@/lib/utilidades';

type Props = {
  vagaId: string;
  nomeCandidata: string;
  emailCandidata: string;
  textoDaVaga?: string;
};

export default function FormularioCandidatura({
  vagaId,
  nomeCandidata,
  emailCandidata,
  textoDaVaga = '',
}: Props) {
  const acaoComId = enviarCandidatura.bind(null, vagaId);
  const [estado, acaoDoForm] = useActionState<Estado, FormData>(
    acaoComId,
    ESTADO_INICIAL,
  );
  const [selecionadas, setSelecionadas] = useState<string[]>([]);
  const idErroHabilidades = useId();

  const habilidadesCitadas = useMemo(
    () => extrairHabilidadesCitadas(HABILIDADES_SUGERIDAS, textoDaVaga),
    [textoDaVaga],
  );

  const citadasSelecionadas = selecionadas.filter((hab) =>
    habilidadesCitadas.includes(hab),
  );

  function alternarHabilidade(habilidade: string) {
    setSelecionadas((atual) =>
      atual.includes(habilidade)
        ? atual.filter((item) => item !== habilidade)
        : [...atual, habilidade],
    );
  }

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

      {habilidadesCitadas.length > 0 && (
        <p className="m-0 rounded-xl border border-borda bg-destaque-fundo px-3 py-2 text-xs text-destaque">
          Habilidades citadas na descrição desta vaga:{' '}
          <strong>{habilidadesCitadas.join(', ')}</strong>.
        </p>
      )}

      <fieldset
        aria-describedby={estado.erros.habilidades ? idErroHabilidades : undefined}
        className="space-y-2.5 rounded-xl border border-borda bg-fundo p-4"
      >
        <legend className="px-1 text-sm font-medium text-principal">
          Suas habilidades para esta vaga (opcional)
        </legend>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {HABILIDADES_SUGERIDAS.map((habilidade) => {
            const citada = habilidadesCitadas.includes(habilidade);
            return (
              <label
                key={habilidade}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-sm text-principal hover:bg-superficie"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="habilidades"
                    value={habilidade}
                    checked={selecionadas.includes(habilidade)}
                    onChange={() => alternarHabilidade(habilidade)}
                    className="h-4 w-4 accent-destaque"
                  />
                  <span>{habilidade}</span>
                </span>
                {citada && (
                  <span className="rounded bg-destaque-fundo px-1.5 py-0.5 text-[10px] font-semibold text-destaque">
                    na vaga
                  </span>
                )}
              </label>
            );
          })}
        </div>

        <p className="m-0 border-t border-borda pt-2 text-xs text-suave" aria-live="polite">
          Selecionadas: <strong className="text-principal">{selecionadas.length}</strong>
          {habilidadesCitadas.length > 0 && (
            <>
              {' '}
              · <strong className="text-destaque">{citadasSelecionadas.length}</strong> de{' '}
              {habilidadesCitadas.length} citada(s) no texto da vaga
            </>
          )}
        </p>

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
