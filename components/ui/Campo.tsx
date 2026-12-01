'use client';

import { useId } from 'react';
import type { ComponentProps } from 'react';

type Props = ComponentProps<'input'> & {
  rotulo: string;
  erro?: string;
};

export default function Campo({
  rotulo,
  erro,
  id: idProp,
  className = '',
  ...resto
}: Props) {
  const idGerado = useId();
  const id = idProp ?? idGerado;
  const idDoErro = `${id}-erro`;

  return (
    <div className="flex flex-col gap-1.5 text-left">
      <label htmlFor={id} className="text-sm font-medium text-suave">
        {rotulo}
      </label>
      <input
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? idDoErro : undefined}
        className={`w-full rounded-lg border border-borda-campo bg-superficie px-3 py-2.5 text-sm text-principal placeholder:text-suave aria-[invalid=true]:border-erro ${className}`}
        {...resto}
      />
      {erro && (
        <p id={idDoErro} className="m-0 text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
