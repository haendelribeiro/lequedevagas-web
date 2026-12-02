'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { sair } from '@/app/painel/acoes';
import NavLink from '@/components/NavLink';
import { emitirSessaoSincronizada } from '@/components/SincronizarSessao';
import type { Quem } from '@/lib/sessao';

export default function MenuSessao() {
  const pathname = usePathname();
  const [quem, setQuem] = useState<Quem | null>(null);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    function aoSincronizar(evento: Event) {
      const custom = evento as CustomEvent<Quem | null>;
      setQuem(custom.detail ?? null);
      setCarregado(true);
    }

    window.addEventListener('sessaoSincronizada', aoSincronizar);
    return () => window.removeEventListener('sessaoSincronizada', aoSincronizar);
  }, []);

  useEffect(() => {
    let ativo = true;
    fetch('/api/sessao', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { quem: null }))
      .then((data: { quem: Quem | null }) => {
        if (ativo) {
          setQuem(data.quem ?? null);
          setCarregado(true);
        }
      })
      .catch(() => {
        if (ativo) {
          setQuem(null);
          setCarregado(true);
        }
      });
    return () => {
      ativo = false;
    };
  }, [pathname]);

  if (!carregado) {
    return (
      <div
        aria-hidden="true"
        className="flex items-center gap-2 border-l border-borda pl-2 sm:pl-3"
      >
        <span className="inline-flex h-8 w-14 rounded-lg border border-borda bg-campo opacity-50" />
        <span className="inline-flex h-8 w-24 rounded-lg border border-borda bg-superficie opacity-50" />
      </div>
    );
  }

  if (!quem) {
    return (
      <div className="flex items-center gap-2 border-l border-borda pl-2 sm:pl-3">
        <NavLink href="/entrar">Entrar</NavLink>
        <Link
          href="/cadastro"
          className="rounded-lg bg-acao px-3.5 py-1.5 text-xs font-semibold text-sobre-acao no-underline shadow-xs transition hover:opacity-90 sm:text-sm"
        >
          Criar conta
        </Link>
      </div>
    );
  }

  return (
    <>
      <NavLink href="/painel">Painel</NavLink>

      {quem.papel === 'empresa' && typeof quem.empresaSlug === 'string' && (
        <Link
          href="/vagas/nova"
          className="rounded-lg bg-acao px-3 py-1.5 text-xs font-semibold text-sobre-acao no-underline shadow-xs transition hover:opacity-90 sm:text-sm"
        >
          + Publicar vaga
        </Link>
      )}

      <div className="flex items-center gap-2 border-l border-borda pl-2 sm:gap-3 sm:pl-3">
        <div className="text-right leading-tight">
          <p className="max-w-[140px] truncate text-xs font-semibold text-principal">
            {quem.nome}
          </p>
          <p className="hidden text-[11px] capitalize text-suave sm:block">{quem.papel}</p>
        </div>
        <form
          action={async () => {
            try {
              await sair();
            } finally {
              setQuem(null);
              emitirSessaoSincronizada(null);
            }
          }}
        >
          <button
            type="submit"
            className="cursor-pointer rounded-lg border border-borda bg-campo px-2.5 py-1 text-xs font-medium text-principal transition-colors hover:border-borda-campo hover:bg-superficie-hover"
          >
            Sair
          </button>
        </form>
      </div>
    </>
  );
}
