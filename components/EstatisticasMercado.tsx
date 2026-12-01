import Link from 'next/link';
import type { Numeros } from '@/lib/tipos';

type Props = {
  numeros: Numeros;
  areaSelecionada?: string;
};

export default function EstatisticasMercado({ numeros, areaSelecionada }: Props) {
  const total = numeros.total;
  const entradasArea = Object.entries(numeros.porArea);

  return (
    <section
      aria-label="Números do mercado no mural"
      className="space-y-4 rounded-2xl border border-borda bg-superficie p-4 sm:p-5"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="m-0 text-base font-bold text-principal">
            Números do mural
          </h2>
          <p className="m-0 mt-0.5 text-xs text-suave">
            {total} vagas abertas · {numeros.aceitamIniciante} aceitam iniciantes ·{' '}
            {numeros.arquivadas} arquivadas
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-suave">
          {Object.entries(numeros.porSenioridade).map(([nivel, qtd]) => (
            <span
              key={nivel}
              className="rounded-lg border border-borda bg-fundo px-2.5 py-1 text-principal"
            >
              {nivel}: <strong>{qtd}</strong>
            </span>
          ))}
        </div>
      </div>

      {entradasArea.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entradasArea.map(([area, qtd]) => {
            const ativa = areaSelecionada === area;
            return (
              <Link
                key={area}
                href={ativa ? '/vagas' : `/vagas?area=${encodeURIComponent(area)}`}
                className={`rounded-full border px-3 py-1 text-xs no-underline transition-colors ${
                  ativa
                    ? 'border-principal bg-principal font-semibold text-fundo'
                    : 'border-borda bg-fundo text-principal hover:border-borda-campo'
                }`}
              >
                {area}: {qtd}
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
