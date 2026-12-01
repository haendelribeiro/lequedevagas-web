'use server';

import { updateTag } from 'next/cache';
import {
  apagarCandidatura,
  buscarCandidatura,
  buscarVaga,
  guardarCandidatura,
} from '@/lib/api';
import { EsquemaDaCandidatura } from '@/lib/esquemas';
import { porCampo } from '@/lib/formulario';
import { podeCandidatar, podeDesistir } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';
import type { Estado } from '@/lib/tipos';

export async function enviarCandidatura(
  vagaId: string,
  _estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const quem = await usuarioAtual();

  if (!podeCandidatar(quem)) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Entre com uma conta de candidata para se candidatar.',
    };
  }

  const vaga = await buscarVaga(vagaId);
  if (!vaga) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Vaga não encontrada.',
    };
  }

  if (vaga.arquivada) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Esta vaga está arquivada e não aceita candidaturas.',
    };
  }

  const habilidades = dados
    .getAll('habilidades')
    .filter((item): item is string => typeof item === 'string');

  const analise = EsquemaDaCandidatura.safeParse({ habilidades });
  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores: {},
      mensagem: 'Revise as habilidades selecionadas.',
    };
  }

  // Nome, e-mail e pessoaId vêm exclusivamente da sessão (nunca do FormData).
  const res = await guardarCandidatura(vagaId, {
    nome: quem.nome,
    email: quem.email,
    pessoaId: quem.id,
    habilidades: analise.data.habilidades,
  });

  if (!res.ok) {
    return {
      ok: false,
      erros: res.erros,
      valores: {},
      mensagem: res.mensagem,
    };
  }

  updateTag('candidaturas');
  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: 'Candidatura registrada com sucesso! Boa sorte no processo.',
  };
}

export async function desistirCandidatura(candidaturaId: string): Promise<Estado> {
  const quem = await usuarioAtual();
  const cand = await buscarCandidatura(candidaturaId);

  if (!cand) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Candidatura não encontrada.',
    };
  }

  if (!podeDesistir(quem, cand)) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: 'Você só pode desistir das suas próprias candidaturas.',
    };
  }

  const res = await apagarCandidatura(candidaturaId);
  if (!res.ok) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: res.mensagem,
    };
  }

  updateTag('candidaturas');
  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: 'Você desistiu desta candidatura.',
  };
}
