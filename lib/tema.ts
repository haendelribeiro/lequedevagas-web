'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type Tema = 'sistema' | 'claro' | 'escuro';

export const CHAVE_TEMA = 'leque_tema';
const EVENTO_TEMA = 'temaAlterado';

function validarTema(valor: string | null): Tema {
  if (valor === 'claro' || valor === 'escuro') return valor;
  return 'sistema';
}

function assinarTema(aoMudar: () => void) {
  window.addEventListener(EVENTO_TEMA, aoMudar);
  window.addEventListener('storage', aoMudar);
  return () => {
    window.removeEventListener(EVENTO_TEMA, aoMudar);
    window.removeEventListener('storage', aoMudar);
  };
}

function lerSnapshot(): Tema {
  try {
    return validarTema(localStorage.getItem(CHAVE_TEMA));
  } catch {
    return 'sistema';
  }
}

function lerSnapshotServidor(): Tema {
  return 'sistema';
}

function aplicarNoHtml(tema: Tema) {
  if (typeof document === 'undefined') return;
  if (tema === 'sistema') {
    document.documentElement.removeAttribute('data-tema');
  } else {
    document.documentElement.setAttribute('data-tema', tema);
  }
}

export function useTema() {
  const tema = useSyncExternalStore(assinarTema, lerSnapshot, lerSnapshotServidor);

  const definirTema = useCallback((proximo: Tema) => {
    try {
      if (proximo === 'sistema') {
        localStorage.removeItem(CHAVE_TEMA);
      } else {
        localStorage.setItem(CHAVE_TEMA, proximo);
      }
    } catch {
      // Ignora erro se localStorage estiver indisponível
    }
    aplicarNoHtml(proximo);
    window.dispatchEvent(new Event(EVENTO_TEMA));
  }, []);

  return { tema, definirTema };
}
