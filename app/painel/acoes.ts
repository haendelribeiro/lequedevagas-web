'use server';

import { updateTag } from 'next/cache';
import { signOut } from '@/auth';
import { apagarPessoa } from '@/lib/api';
import { usuarioAtual } from '@/lib/sessao';
import type { Estado } from '@/lib/tipos';

export async function sair(): Promise<void> {
  await signOut({ redirectTo: '/' });
}

export async function apagarConta(): Promise<Estado> {
  const quem = await usuarioAtual();

  if (!quem) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Você precisa estar conectado para apagar a conta.',
    };
  }

  // O id vem exclusivamente da sessão atual (nunca de parâmetro ou formulário).
  const res = await apagarPessoa(quem.id);
  if (!res.ok) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: res.mensagem,
    };
  }

  updateTag('candidaturas');
  updateTag('vagas');
  await signOut({ redirectTo: '/' });

  return { ok: true, erros: {}, valores: {} };
}
