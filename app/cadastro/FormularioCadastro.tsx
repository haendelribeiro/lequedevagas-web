'use client';

import Link from 'next/link';
import { useActionState, useEffect, useState } from 'react';
import { cadastrar } from '@/app/cadastro/acoes';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import Campo from '@/components/ui/Campo';
import type { Quem } from '@/lib/sessao';
import { ESTADO_INICIAL, type Estado } from '@/lib/tipos';

export default function FormularioCadastro() {
  const [estado, acaoDoForm] = useActionState<Estado, FormData>(
    cadastrar,
    ESTADO_INICIAL,
  );
  const [quem, setQuem] = useState<Quem | null>(null);

  useEffect(() => {
    let ativo = true;
    fetch('/api/sessao', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { quem: null }))
      .then((data: { quem: Quem | null }) => {
        if (ativo) setQuem(data.quem ?? null);
      })
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, []);

  if (quem) {
    return (
      <div className="space-y-4 rounded-xl border border-borda bg-fundo p-5 text-center">
        <p className="m-0 text-sm text-principal">
          Você já está conectado como <strong>{quem.nome}</strong>.
        </p>
        <Link
          href="/painel"
          className="inline-block rounded-lg bg-acao px-4 py-2 text-sm font-semibold text-sobre-acao no-underline shadow-xs hover:opacity-90"
        >
          Ir para o painel
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <form action={acaoDoForm} noValidate className="space-y-4">
        {estado.mensagem && (
          <p
            role="alert"
            className="m-0 rounded-lg border border-erro bg-fundo p-3 text-left text-sm text-erro"
          >
            {estado.mensagem}
          </p>
        )}

        <Campo
          rotulo="Nome completo *"
          name="nome"
          type="text"
          autoComplete="name"
          defaultValue={estado.valores.nome ?? ''}
          key={`nome-${estado.valores.nome ?? ''}`}
          placeholder="Seu nome completo"
          erro={estado.erros.nome}
          required
        />

        <Campo
          rotulo="E-mail *"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={estado.valores.email ?? ''}
          key={`email-${estado.valores.email ?? ''}`}
          placeholder="seu@email.com"
          erro={estado.erros.email}
          required
        />

        <Campo
          rotulo="Senha * (8 a 72 caracteres)"
          name="senha"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo 8 caracteres"
          erro={estado.erros.senha}
          required
        />

        <BotaoDeEnviar enviando="Criando conta…" className="w-full">
          Criar conta
        </BotaoDeEnviar>
      </form>

      <p className="m-0 text-center text-sm text-suave">
        Já possui uma conta?{' '}
        <Link href="/entrar" className="font-semibold text-principal">
          Entrar agora
        </Link>
      </p>
    </div>
  );
}
