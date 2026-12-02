'use client';

type Props = {
  id: string;
  rotulo: string;
  erro?: string;
  idDoErro: string;
  idDoContador: string;
  mostrarContador?: boolean;
  tamanhoAtual: number;
  maxLength?: number;
  minimoCaracteres?: number;
  children: React.ReactNode;
};

export function montarAriaDescribedBy({
  erro,
  idDoErro,
  mostrarContador,
  idDoContador,
  ariaDescribedByProp,
}: {
  erro?: string;
  idDoErro: string;
  mostrarContador?: boolean;
  idDoContador: string;
  ariaDescribedByProp?: string;
}): string | undefined {
  const ids = [
    ariaDescribedByProp,
    erro ? idDoErro : undefined,
    mostrarContador ? idDoContador : undefined,
  ].filter(Boolean);
  return ids.length > 0 ? ids.join(' ') : undefined;
}

export default function EnvoltorioCampo({
  id,
  rotulo,
  erro,
  idDoErro,
  idDoContador,
  mostrarContador,
  tamanhoAtual,
  maxLength,
  minimoCaracteres,
  children,
}: Props) {
  const abaixoDoMinimo =
    typeof minimoCaracteres === 'number' && tamanhoAtual > 0 && tamanhoAtual < minimoCaracteres;
  const pertoDoLimite =
    typeof maxLength === 'number' && maxLength > 0 && tamanhoAtual >= Math.floor(maxLength * 0.9);

  return (
    <div className="flex flex-col gap-1.5 text-left">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-suave">
          {rotulo}
        </label>

        {mostrarContador && (
          <span
            id={idDoContador}
            className={`text-xs tabular-nums ${
              abaixoDoMinimo || pertoDoLimite ? 'font-medium text-aviso' : 'text-suave'
            }`}
          >
            {maxLength ? `${tamanhoAtual} / ${maxLength}` : `${tamanhoAtual} caracteres`}
            {abaixoDoMinimo && minimoCaracteres ? ` (mín. ${minimoCaracteres})` : ''}
          </span>
        )}
      </div>

      {children}

      {erro && (
        <p id={idDoErro} className="m-0 text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
