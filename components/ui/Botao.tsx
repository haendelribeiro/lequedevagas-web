import type { ComponentProps } from 'react';

const VARIANTES = {
  primario: 'bg-acao text-sobre-acao shadow-xs hover:opacity-90',
  secundario: 'border border-borda-campo bg-campo text-principal hover:bg-superficie-hover',
  sutil: 'border border-borda bg-fundo text-principal hover:bg-superficie-hover hover:border-borda-campo',
  perigo: 'border border-erro bg-fundo text-erro hover:bg-erro-fundo',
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
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variante]} ${className}`}
      {...resto}
    >
      {children}
    </button>
  );
}
