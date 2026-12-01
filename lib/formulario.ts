import type { z } from 'zod';

export function porCampo(erro: z.ZodError): Record<string, string> {
  const resultado: Record<string, string> = {};
  for (const issue of erro.issues) {
    const campo = String(issue.path[0] ?? '');
    if (campo && !resultado[campo]) {
      resultado[campo] = issue.message;
    }
  }
  return resultado;
}

export function valoresDe(dados: FormData): Record<string, string> {
  const valores: Record<string, string> = {};
  for (const [chave, valor] of dados.entries()) {
    if (typeof valor === 'string' && !(chave in valores)) {
      valores[chave] = valor;
    }
  }
  return valores;
}
