'use server';

import { signIn } from '@/auth';
import { guardarPessoa } from '@/lib/api';
import { EsquemaDoCadastro } from '@/lib/esquemas';
import { porCampo, valoresDe } from '@/lib/formulario';
import type { Estado } from '@/lib/tipos';

export async function cadastrar(_estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha;

  const analise = EsquemaDoCadastro.safeParse({
    nome: dados.get('nome'),
    email: dados.get('email'),
    senha: dados.get('senha'),
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
    };
  }

  const res = await guardarPessoa({
    nome: analise.data.nome,
    email: analise.data.email,
    senha: analise.data.senha,
  });

  if (!res.ok) {
    return {
      ok: false,
      erros: res.erros,
      valores,
      mensagem: res.mensagem,
    };
  }

  await signIn('credentials', {
    email: analise.data.email,
    senha: analise.data.senha,
    redirectTo: '/painel',
  });

  return { ok: true, erros: {}, valores: {} };
}
