import type { Quem } from '@/lib/sessao';

export function podePublicar(
  quem: Quem | null,
): quem is Quem & { empresaSlug: string } {
  return quem?.papel === 'empresa' && typeof quem.empresaSlug === 'string';
}

export function podeEditarEmpresa(quem: Quem | null, slug: string): boolean {
  return quem?.papel === 'empresa' && quem.empresaSlug === slug;
}

export function podeCandidatar(
  quem: Quem | null,
): quem is Quem & { papel: 'candidata' } {
  return quem?.papel === 'candidata';
}

export function podeArquivar(
  quem: Quem | null,
  vaga: { autorId: string | null },
): boolean {
  return quem !== null && vaga.autorId === quem.id;
}

export function podeEditarVaga(
  quem: Quem | null,
  vaga: { autorId: string | null },
): boolean {
  return podeArquivar(quem, vaga);
}

export function podeDesistir(
  quem: Quem | null,
  candidatura: { pessoaId: string | null },
): boolean {
  return quem !== null && candidatura.pessoaId === quem.id;
}
