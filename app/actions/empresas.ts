'use server';

import { updateTag } from 'next/cache';
import { buscarEmpresa, guardarEmpresa } from '@/lib/api';
import { EsquemaDaEmpresa } from '@/lib/esquemas';
import { porCampo, valoresDe } from '@/lib/formulario';
import { podeEditarEmpresa } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';
import type { Estado } from '@/lib/tipos';

export async function salvarEmpresa(
  slug: string,
  _estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const quem = await usuarioAtual();
  const valores = valoresDe(dados);

  if (!podeEditarEmpresa(quem, slug)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: 'Você não tem permissão para editar o perfil desta empresa.',
    };
  }

  const empresaExistente = await buscarEmpresa(slug);
  if (!empresaExistente) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: 'Empresa não encontrada.',
    };
  }

  const analise = EsquemaDaEmpresa.safeParse({
    nome: dados.get('nome'),
    site: dados.get('site'),
    sobre: dados.get('sobre'),
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
      mensagem: 'Corrija os campos destacados antes de salvar.',
    };
  }

  const res = await guardarEmpresa(slug, analise.data);
  if (!res.ok) {
    return {
      ok: false,
      erros: res.erros,
      valores,
      mensagem: res.mensagem,
    };
  }

  updateTag('empresas');
  updateTag('vagas');

  return {
    ok: true,
    erros: {},
    valores: {
      nome: res.dado.nome,
      site: res.dado.site,
      sobre: res.dado.sobre,
    },
    mensagem: 'Perfil da empresa atualizado com sucesso!',
  };
}
