'use client';

import { useState } from 'react';

type Props = {
  vagaId: string;
  titulo: string;
  empresa: string;
};

export default function BotaoCompartilhar({ vagaId, titulo, empresa }: Props) {
  const [copiado, setCopiado] = useState(false);

  async function handleCompartilhar() {
    const url = `${window.location.origin}/vagas/${vagaId}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${titulo} - ${empresa}`,
          text: `Confira esta vaga de ${titulo} na ${empresa} no Leque de Vagas:`,
          url,
        });
        return;
      } catch {
        // Fallback para copiar link
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCompartilhar}
        aria-label={`Compartilhar link da vaga ${titulo}`}
        className="cursor-pointer rounded-lg border border-borda bg-fundo px-2.5 py-1 text-xs font-medium text-principal hover:border-borda-campo"
      >
        Compartilhar
      </button>

      {copiado && (
        <p
          role="status"
          className="fixed right-4 bottom-4 z-50 m-0 rounded-xl border border-borda-campo bg-sucesso-fundo px-4 py-2.5 text-xs font-semibold text-sucesso shadow-lg"
        >
          Link da vaga copiado para a área de transferência.
        </p>
      )}
    </div>
  );
}
