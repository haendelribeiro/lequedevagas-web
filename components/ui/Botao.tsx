import type { ComponentProps } from 'react';

const VARIANTES = {
  primario: 'bg-principal text-fundo hover:opacity-90',
  secundario: 'border border-borda-campo bg-fundo text-principal hover:bg-superficie',
  perigo: 'border border-erro text-erro bg-fundo hover:bg-erro hover:text-fundo',
} as const;

type Props = ComponentProps<'button'> & {
  variante?: keyof typeof VARIANTES;
};

export default function Botao({
  variante = 'primario',
  type = 'button',
  className = '',
  children,
  ...resto
}: Props) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variante]} ${className}`}
      {...resto}
    >
      {children}
    </button>
  );
}
