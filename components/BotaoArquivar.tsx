'use client';

import { useRouter } from 'next/navigation';
import { useActionState } from 'react';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import { arquivarVagaAction, desarquivarVagaAction } from '@/app/actions/vagas';
import { ESTADO_INICIAL, type Estado } from '@/lib/tipos';

type Props = {
  vagaId: string;
  arquivada: boolean;
};

export default function BotaoArquivar({ vagaId, arquivada }: Props) {
  const router = useRouter();
  const acaoBase = (arquivada ? desarquivarVagaAction : arquivarVagaAction).bind(null, vagaId);
  const [estado, acaoDoForm] = useActionState<Estado, FormData>(
    async () => {
      const res = await acaoBase();
      if (res.ok) router.refresh();
      return res;
    },
    ESTADO_INICIAL,
  );

  return (
    <form action={acaoDoForm} className="inline-flex flex-col items-start gap-1">
      <BotaoDeEnviar
        variante="secundario"
        enviando={arquivada ? 'Desarquivando…' : 'Arquivando…'}
        className="px-3 py-1.5 text-xs"
      >
        {arquivada ? 'Desarquivar' : 'Arquivar'}
      </BotaoDeEnviar>
      {!estado.ok && estado.mensagem && (
        <p role="alert" className="m-0 text-xs text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
