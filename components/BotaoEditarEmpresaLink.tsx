'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Quem } from '@/lib/sessao';

export default function BotaoEditarEmpresaLink({ slug }: { slug: string }) {
  const [autorizado, setAutorizado] = useState(false);

  useEffect(() => {
    let ativo = true;
    fetch('/api/sessao', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { quem: null }))
      .then((data: { quem: Quem | null }) => {
        if (ativo && data.quem?.papel === 'empresa' && data.quem.empresaSlug === slug) {
          setAutorizado(true);
        }
      })
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, [slug]);

  if (!autorizado) return null;

  return (
    <Link
      href={`/empresas/${slug}/editar`}
      className="rounded-lg bg-principal px-4 py-2 text-xs font-semibold text-fundo no-underline hover:opacity-90"
    >
      Editar perfil
    </Link>
  );
}
