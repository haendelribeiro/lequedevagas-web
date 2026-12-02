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
  { nome: 'Ana · Aurora Tech', perfil: 'Empresa', email: 'ana@exemplo.com' },
  { nome: 'Bruno · Nuvem Rosa', perfil: 'Empresa', email: 'bruno@exemplo.com' },
  { nome: 'Carla · Candidata', perfil: 'Candidata', email: 'carla@exemplo.com' },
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
            className="rounded-lg bg-acao px-4 py-2 text-sm font-semibold text-sobre-acao no-underline shadow-xs hover:opacity-90"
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
      <div className="space-y-2.5 rounded-xl border border-borda bg-campo p-4 text-left">
        <p className="text-xs font-semibold uppercase tracking-wide text-suave">
          Contas de exemplo (senha: <span className="font-mono text-principal">leque1234</span>)
        </p>
        <div className="flex flex-col gap-2">
          {CONTAS_EXEMPLO.map((conta) => (
            <button
              key={conta.email}
              type="button"
              onClick={() => preencherConta(conta.email)}
              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-borda bg-superficie px-3 py-2 text-left text-xs transition-colors hover:border-borda-campo hover:bg-superficie-hover"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                    conta.perfil === 'Empresa'
                      ? 'bg-destaque-fundo text-destaque'
                      : 'bg-sucesso-fundo text-sucesso'
                  }`}
                >
                  {conta.perfil}
                </span>
                <span className="truncate font-semibold text-principal">{conta.nome}</span>
              </span>
              <span className="shrink-0 rounded border border-borda bg-campo px-2 py-0.5 text-[11px] font-medium text-suave">
                Preencher
              </span>
            </button>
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
