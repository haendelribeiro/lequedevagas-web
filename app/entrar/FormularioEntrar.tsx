'use client';

import Link from 'next/link';
import { useActionState, useEffect, useState } from 'react';
import { entrar } from '@/app/entrar/acoes';
import { sair } from '@/app/painel/acoes';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import Botao from '@/components/ui/Botao';
import Campo from '@/components/ui/Campo';
import type { Quem } from '@/lib/sessao';
import { ESTADO_INICIAL, type Estado } from '@/lib/tipos';

const CONTAS_EXEMPLO = [
  { label: 'Ana (Aurora Tech · Empresa)', email: 'ana@exemplo.com' },
  { label: 'Bruno (Nuvem Rosa · Empresa)', email: 'bruno@exemplo.com' },
  { label: 'Carla (Candidata)', email: 'carla@exemplo.com' },
] as const;

export default function FormularioEntrar() {
  const [estado, acaoDoForm] = useActionState<Estado, FormData>(entrar, ESTADO_INICIAL);
  const [quem, setQuem] = useState<Quem | null>(null);
  const [emailPreenchido, setEmailPreenchido] = useState('');
  const [senhaPreenchida, setSenhaPreenchida] = useState('');
  const [versaoPreenchimento, setVersaoPreenchimento] = useState(0);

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

  function preencherConta(email: string) {
    setEmailPreenchido(email);
    setSenhaPreenchida('leque1234');
    setVersaoPreenchimento((v) => v + 1);
  }

  if (quem) {
    return (
      <div className="space-y-4 rounded-xl border border-borda bg-fundo p-5 text-center">
        <p className="m-0 text-xs text-suave">Você já está conectado como:</p>
        <p className="m-0 text-base font-bold text-principal">{quem.nome}</p>
        <p className="m-0 text-xs capitalize text-suave">
          Perfil: {quem.papel}
          {quem.empresaSlug ? ` (${quem.empresaSlug})` : ''}
        </p>

        <div className="flex flex-col gap-2 pt-2">
          <Link
            href="/painel"
            className="rounded-lg bg-principal px-4 py-2 text-sm font-semibold text-fundo no-underline hover:opacity-90"
          >
            Ir para o painel
          </Link>
          <form action={sair}>
            <Botao type="submit" variante="secundario" className="w-full">
              Sair da conta
            </Botao>
          </form>
        </div>
      </div>
    );
  }

  const emailValor =
    versaoPreenchimento > 0 && !estado.valores.email
      ? emailPreenchido
      : (estado.valores.email ?? emailPreenchido);

  return (
    <div className="space-y-6">
      <div className="space-y-2 rounded-xl border border-borda bg-fundo p-4 text-left">
        <p className="m-0 text-xs font-semibold uppercase text-suave">
          Contas de exemplo da API (senha: leque1234)
        </p>
        <div className="flex flex-col gap-2">
          {CONTAS_EXEMPLO.map((conta) => (
            <Botao
              key={conta.email}
              variante="secundario"
              onClick={() => preencherConta(conta.email)}
              className="w-full justify-between text-xs"
            >
              <span>{conta.label}</span>
              <span className="text-suave">Preencher</span>
            </Botao>
          ))}
        </div>
      </div>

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
          rotulo="E-mail *"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={emailValor}
          key={`email-${versaoPreenchimento}-${estado.valores.email ?? ''}`}
          placeholder="seu@email.com"
          erro={estado.erros.email}
          required
        />

        <Campo
          rotulo="Senha *"
          name="senha"
          type="password"
          autoComplete="current-password"
          defaultValue={senhaPreenchida}
          key={`senha-${versaoPreenchimento}`}
          placeholder="Sua senha"
          erro={estado.erros.senha}
          required
        />

        <BotaoDeEnviar enviando="Entrando…" className="w-full">
          Entrar
        </BotaoDeEnviar>
      </form>

      <p className="m-0 text-center text-sm text-suave">
        Ainda não tem conta?{' '}
        <Link href="/cadastro" className="font-semibold text-principal">
          Criar conta de candidata
        </Link>
      </p>
    </div>
  );
}
