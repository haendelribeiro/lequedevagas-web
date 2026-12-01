import { cache } from 'react';
import { auth } from '@/auth';
import { buscarPessoa } from '@/lib/api';

/* Pergunta à API quem está autenticado no máximo uma vez por requisição. */
export const usuarioAtual = cache(async () => {
  const sessao = await auth();
  const id = sessao?.user?.id;
  if (!id) return null;

  return buscarPessoa(id);
});

export type Quem = NonNullable<Awaited<ReturnType<typeof usuarioAtual>>>;
