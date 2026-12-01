'use client';

import { useCallback, useSyncExternalStore } from 'react';

const CHAVE_STORAGE = 'leque_vagas_favoritas';
const EVENTO_LOCAL = 'favoritosAtualizados';

function assinarFavoritos(aoMudar: () => void) {
  window.addEventListener(EVENTO_LOCAL, aoMudar);
  window.addEventListener('storage', aoMudar);
  return () => {
    window.removeEventListener(EVENTO_LOCAL, aoMudar);
    window.removeEventListener('storage', aoMudar);
  };
}

function lerSnapshot(): string {
  try {
    return localStorage.getItem(CHAVE_STORAGE) || '[]';
  } catch {
    return '[]';
  }
}

function lerSnapshotServidor(): string {
  return '[]';
}

function converterIds(json: string): string[] {
  try {
    const dado = JSON.parse(json);
    return Array.isArray(dado) ? dado.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function gravarIds(ids: string[]) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(ids));
    window.dispatchEvent(new Event(EVENTO_LOCAL));
  } catch {
    // Ignora erro se localStorage estiver bloqueado
  }
}

export function useFavoritos() {
  const snapshot = useSyncExternalStore(assinarFavoritos, lerSnapshot, lerSnapshotServidor);
  const favoritosIds = converterIds(snapshot);

  const alternar = useCallback(
    (vagaId: string) => {
      const atuais = converterIds(lerSnapshot());
      const novos = atuais.includes(vagaId)
        ? atuais.filter((id) => id !== vagaId)
        : [...atuais, vagaId];
      gravarIds(novos);
    },
    [],
  );

  const remover = useCallback((vagaId: string) => {
    const atuais = converterIds(lerSnapshot());
    gravarIds(atuais.filter((id) => id !== vagaId));
  }, []);

  return { favoritosIds, alternar, remover };
}
