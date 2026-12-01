'use client';

import { useFavoritos } from '@/lib/favoritos';

type Props = {
  vagaId: string;
  titulo: string;
};

export default function BotaoFavorito({ vagaId, titulo }: Props) {
  const { favoritosIds, alternar } = useFavoritos();
  const salvo = favoritosIds.includes(vagaId);

  return (
    <button
      type="button"
      onClick={() => alternar(vagaId)}
      aria-pressed={salvo}
      aria-label={salvo ? `Remover ${titulo} das vagas salvas` : `Salvar ${titulo}`}
      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-borda bg-fundo text-sm text-suave transition-colors hover:border-borda-campo aria-pressed:border-principal aria-pressed:bg-principal aria-pressed:text-fundo"
    >
      <span aria-hidden="true">{salvo ? '★' : '☆'}</span>
    </button>
  );
}
