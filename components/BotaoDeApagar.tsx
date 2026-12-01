'use client';

import { useRouter } from 'next/navigation';
import { useActionState } from 'react';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import { emitirSessaoSincronizada } from '@/components/SincronizarSessao';
import { ESTADO_INICIAL, type Estado } from '@/lib/tipos';

type Props = {
  acao: (estadoAnterior: Estado) => Promise<Estado>;
  pergunta: string;
  enviando: string;
  limparSessaoAoConcluir?: boolean;
  children: React.ReactNode;
  className?: string;
};

export default function BotaoDeApagar({
  acao,
  pergunta,
  enviando,
  limparSessaoAoConcluir = false,
  children,
  className = '',
}: Props) {
  const router = useRouter();
  const [estado, acaoDoForm] = useActionState(
    async (anterior: Estado) => {
      try {
        const res = await acao(anterior);
        if (res.ok) {
          if (limparSessaoAoConcluir) {
            emitirSessaoSincronizada(null);
          }
          router.refresh();
        }
        return res;
      } catch (erro) {
        if (limparSessaoAoConcluir) {
          emitirSessaoSincronizada(null);
        }
        throw erro;
      }
    },
    ESTADO_INICIAL,
  );

  return (
    <form
      action={acaoDoForm}
      onSubmit={(evento) => {
        if (!confirm(pergunta)) {
          evento.preventDefault();
        }
      }}
      className="inline-flex flex-col items-start gap-2"
    >
      <BotaoDeEnviar variante="perigo" enviando={enviando} className={className}>
        {children}
      </BotaoDeEnviar>
      {!estado.ok && estado.mensagem && (
        <p role="alert" className="m-0 text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
