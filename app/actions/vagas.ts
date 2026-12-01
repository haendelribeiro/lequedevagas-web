'use server';

import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  apagarVaga,
  arquivarVaga,
  buscarVaga,
  desarquivarVaga,
  guardarVaga,
  trocarVaga,
} from '@/lib/api';
import { EsquemaDaVaga } from '@/lib/esquemas';
import { porCampo, valoresDe } from '@/lib/formulario';
import { podeArquivar, podeEditarVaga, podePublicar } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';
import type { Estado } from '@/lib/tipos';

export async function publicarVaga(
  _estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const quem = await usuarioAtual();
  const valores = valoresDe(dados);

  if (!podePublicar(quem)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: 'Apenas contas de empresa podem publicar vagas.',
    };
  }

  const analise = EsquemaDaVaga.safeParse({
    titulo: dados.get('titulo'),
    area: dados.get('area'),
    senioridade: dados.get('senioridade'),
    local: dados.get('local'),
    aceitaIniciante: dados.get('aceitaIniciante') === 'on',
    descricao: dados.get('descricao'),
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
      mensagem: 'Corrija os campos destacados antes de continuar.',
    };
  }

  const res = await guardarVaga({
    ...analise.data,
    empresaSlug: quem.empresaSlug,
    autorId: quem.id,
  });

  if (!res.ok) {
    return {
      ok: false,
      erros: res.erros,
      valores,
      mensagem: res.mensagem,
    };
  }

  updateTag('vagas');
  redirect(`/vagas/${res.dado.id}`);
}

export async function editarVaga(
  vagaId: string,
  _estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const quem = await usuarioAtual();
  const valores = valoresDe(dados);
  const vagaExistente = await buscarVaga(vagaId);

  if (!vagaExistente) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: 'Vaga não encontrada para edição.',
    };
  }

  if (!podeEditarVaga(quem, vagaExistente)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: 'Você não tem permissão para editar esta vaga.',
    };
  }

  const analise = EsquemaDaVaga.safeParse({
    titulo: dados.get('titulo'),
    area: dados.get('area'),
    senioridade: dados.get('senioridade'),
    local: dados.get('local'),
    aceitaIniciante: dados.get('aceitaIniciante') === 'on',
    descricao: dados.get('descricao'),
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
      mensagem: 'Corrija os campos destacados antes de salvar.',
    };
  }

  const res = await trocarVaga(vagaId, {
    ...analise.data,
    empresaSlug: vagaExistente.empresaSlug,
  });

  if (!res.ok) {
    return {
      ok: false,
      erros: res.erros,
      valores,
      mensagem: res.mensagem,
    };
  }

  updateTag('vagas');
  redirect(`/vagas/${vagaId}`);
}

export async function arquivarVagaAction(vagaId: string): Promise<Estado> {
  const quem = await usuarioAtual();
  const vaga = await buscarVaga(vagaId);

  if (!vaga) {
    return { ok: false, erros: {}, valores: {}, mensagem: 'Vaga não encontrada.' };
  }

  if (!podeArquivar(quem, vaga)) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Apenas quem publicou pode arquivar esta vaga.',
    };
  }

  const res = await arquivarVaga(vagaId);
  if (!res.ok) {
    return { ok: false, erros: {}, valores: {}, mensagem: res.mensagem };
  }

  updateTag('vagas');
  return { ok: true, erros: {}, valores: {}, mensagem: 'Vaga arquivada.' };
}

export async function desarquivarVagaAction(vagaId: string): Promise<Estado> {
  const quem = await usuarioAtual();
  const vaga = await buscarVaga(vagaId);

  if (!vaga) {
    return { ok: false, erros: {}, valores: {}, mensagem: 'Vaga não encontrada.' };
  }

  if (!podeArquivar(quem, vaga)) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Apenas quem publicou pode desarquivar esta vaga.',
    };
  }

  const res = await desarquivarVaga(vagaId);
  if (!res.ok) {
    return { ok: false, erros: {}, valores: {}, mensagem: res.mensagem };
  }

  updateTag('vagas');
  return { ok: true, erros: {}, valores: {}, mensagem: 'Vaga reaberta no mural.' };
}

export async function apagarVagaAction(vagaId: string): Promise<Estado> {
  const quem = await usuarioAtual();
  const vaga = await buscarVaga(vagaId);

  if (!vaga) {
    return { ok: false, erros: {}, valores: {}, mensagem: 'Vaga não encontrada.' };
  }

  if (!podeEditarVaga(quem, vaga)) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Apenas quem publicou pode apagar esta vaga.',
    };
  }

  const res = await apagarVaga(vagaId);
  if (!res.ok) {
    return { ok: false, erros: {}, valores: {}, mensagem: res.mensagem };
  }

  updateTag('vagas');
  updateTag('candidaturas');
  redirect('/painel');
}
