'use client';

import { useId } from 'react';
import type { ComponentProps } from 'react';

type Props = ComponentProps<'select'> & {
  rotulo: string;
  erro?: string;
};

export default function Selecionar({
  rotulo,
  erro,
  id: idProp,
  className = '',
  children,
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
      <select
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? idDoErro : undefined}
        className={`h-10 w-full rounded-lg border border-borda-campo bg-campo px-3 text-sm text-principal transition focus:border-foco focus:outline-none focus:ring-2 focus:ring-foco/20 aria-[invalid=true]:border-erro ${className}`}
        {...resto}
      >
        {children}
      </select>
      {erro && (
        <p id={idDoErro} className="m-0 text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
