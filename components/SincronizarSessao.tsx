'use client';

import { useEffect } from 'react';
import type { Quem } from '@/lib/sessao';

export function emitirSessaoSincronizada(quem: Quem | null) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<Quem | null>('sessaoSincronizada', { detail: quem }));
  }
}

export default function SincronizarSessao({ quem }: { quem: Quem | null }) {
  useEffect(() => {
    emitirSessaoSincronizada(quem);
  }, [quem]);

  return null;
}
