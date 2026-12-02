'use client';

import { useTema, type Tema } from '@/lib/tema';

const OPCOES: { valor: Tema; rotulo: string }[] = [
  { valor: 'claro', rotulo: 'Claro' },
  { valor: 'escuro', rotulo: 'Escuro' },
  { valor: 'sistema', rotulo: 'Sistema' },
];

function IconeTema({ tema }: { tema: Tema }) {
  if (tema === 'claro') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    );
  }

  if (tema === 'escuro') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    );
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

const PROXIMO: Record<Tema, Tema> = {
  sistema: 'claro',
  claro: 'escuro',
  escuro: 'sistema',
};

const ROTULO_ATUAL: Record<Tema, string> = {
  sistema: 'Sistema',
  claro: 'Claro',
  escuro: 'Escuro',
};

export default function SeletorDeTema({
  modo = 'completo',
}: {
  modo?: 'compacto' | 'completo';
}) {
  const { tema, definirTema } = useTema();

  if (modo === 'compacto') {
    const proximo = PROXIMO[tema];
    return (
      <button
        type="button"
        onClick={() => definirTema(proximo)}
        aria-label={`Tema atual: ${ROTULO_ATUAL[tema]}. Mudar para ${ROTULO_ATUAL[proximo]}`}
        title={`Tema: ${ROTULO_ATUAL[tema]} (clique para alternar)`}
        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-borda bg-campo px-2.5 text-xs font-medium text-principal transition-colors hover:border-borda-campo hover:bg-superficie-hover"
      >
        <IconeTema tema={tema} />
        <span className="hidden sm:inline">{ROTULO_ATUAL[tema]}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Aparência da página"
      className="inline-flex items-center gap-1 rounded-xl border border-borda bg-campo p-1"
    >
      {OPCOES.map((op) => {
        const ativo = tema === op.valor;
        return (
          <button
            key={op.valor}
            type="button"
            aria-pressed={ativo}
            onClick={() => definirTema(op.valor)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              ativo
                ? 'bg-acao text-sobre-acao shadow-xs'
                : 'text-suave hover:bg-superficie-hover hover:text-principal'
            }`}
          >
            <IconeTema tema={op.valor} />
            <span>{op.rotulo}</span>
          </button>
        );
      })}
    </div>
  );
}
