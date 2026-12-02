'use client';

import { useId, useState } from 'react';
import type { ComponentProps } from 'react';
import EnvoltorioCampo, {
  montarAriaDescribedBy,
} from '@/components/ui/EnvoltorioCampo';

type Props = ComponentProps<'input'> & {
  rotulo: string;
  erro?: string;
  mostrarContador?: boolean;
  minimoCaracteres?: number;
};

export default function Campo({
  rotulo,
  erro,
  mostrarContador = false,
  minimoCaracteres,
  id: idProp,
  className = '',
  defaultValue,
  value,
  maxLength,
  onChange,
  'aria-describedby': ariaDescribedByProp,
  ...resto
}: Props) {
  const idGerado = useId();
  const id = idProp ?? idGerado;
  const idDoErro = `${id}-erro`;
  const idDoContador = `${id}-contador`;

  const [tamanho, setTamanho] = useState(() =>
    String(value ?? defaultValue ?? '').length,
  );
  const tamanhoAtual = value !== undefined ? String(value).length : tamanho;

  return (
    <EnvoltorioCampo
      id={id}
      rotulo={rotulo}
      erro={erro}
      idDoErro={idDoErro}
      idDoContador={idDoContador}
      mostrarContador={mostrarContador}
      tamanhoAtual={tamanhoAtual}
      maxLength={maxLength}
      minimoCaracteres={minimoCaracteres}
    >
      <input
        id={id}
        {...(value !== undefined ? { value } : { defaultValue })}
        maxLength={maxLength}
        aria-invalid={erro ? true : undefined}
        aria-describedby={montarAriaDescribedBy({
          erro,
          idDoErro,
          mostrarContador,
          idDoContador,
          ariaDescribedByProp,
        })}
        onChange={(evento) => {
          setTamanho(evento.currentTarget.value.length);
          onChange?.(evento);
        }}
        className={`h-10 w-full rounded-lg border border-borda-campo bg-campo px-3 text-sm text-principal placeholder:text-suave transition focus:border-foco focus:outline-none focus:ring-2 focus:ring-foco/20 aria-[invalid=true]:border-erro ${className}`}
        {...resto}
      />
    </EnvoltorioCampo>
  );
}
