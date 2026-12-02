'use client';

import { useState } from 'react';
import { IconeCopiar } from '@/components/Icones';

export default function AcoesContatoCandidata({
  email,
  nome,
}: {
  email: string;
  nome: string;
}) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <a
        href={`mailto:${email}`}
        className="text-suave underline-offset-2 hover:text-principal hover:underline"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copiar}
        aria-label={`Copiar e-mail de ${nome}`}
        className="inline-flex cursor-pointer items-center gap-1 rounded border border-borda bg-superficie px-2 py-0.5 text-[11px] font-medium text-principal transition-colors hover:border-borda-campo hover:bg-superficie-hover"
      >
        <IconeCopiar tamanho={12} />
        <span>{copiado ? 'Copiado!' : 'Copiar e-mail'}</span>
      </button>
    </div>
  );
}
