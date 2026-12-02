'use client';

import { IconeEstrela } from '@/components/Icones';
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
      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-borda bg-campo text-suave transition-colors hover:border-borda-campo hover:text-principal aria-pressed:border-acao aria-pressed:bg-acao aria-pressed:text-sobre-acao"
    >
      <IconeEstrela preenchida={salvo} tamanho={14} />
    </button>
  );
}
