'use client';

import type { ComponentProps } from 'react';
import { useFormStatus } from 'react-dom';
import Botao from '@/components/ui/Botao';

type Props = {
  children: React.ReactNode;
  enviando?: string;
  variante?: ComponentProps<typeof Botao>['variante'];
  className?: string;
};

export default function BotaoDeEnviar({
  children,
  enviando = 'Enviando…',
  variante = 'primario',
  className = '',
}: Props) {
  const { pending } = useFormStatus();

  return (
    <Botao
      type="submit"
      variante={variante}
      disabled={pending}
      className={className}
    >
      {pending ? enviando : children}
    </Botao>
  );
}
