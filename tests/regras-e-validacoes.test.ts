import test from 'node:test';
import assert from 'node:assert/strict';
import {
  podeArquivar,
  podeCandidatar,
  podeDesistir,
  podeEditarEmpresa,
  podeEditarVaga,
  podePublicar,
} from '../lib/permissoes.ts';
import type { Quem } from '../lib/sessao.ts';
import {
  EsquemaDaCandidatura,
  EsquemaDaEmpresa,
  EsquemaDaVaga,
  EsquemaDoCadastro,
  EsquemaDoLogin,
} from '../lib/esquemas.ts';
import { porCampo, valoresDe } from '../lib/formulario.ts';

const candidata: Quem = {
  id: 'cand-1',
  nome: 'Carla Candidata',
  email: 'carla@exemplo.com',
  papel: 'candidata',
  empresaSlug: null,
};

const anaEmpresa: Quem = {
  id: 'emp-1',
  nome: 'Ana Souza',
  email: 'ana@exemplo.com',
  papel: 'empresa',
  empresaSlug: 'aurora-tech',
};

const brunoEmpresa: Quem = {
  id: 'emp-2',
  nome: 'Bruno Lima',
  email: 'bruno@exemplo.com',
  papel: 'empresa',
  empresaSlug: 'nuvem-rosa',
};

test('Permissões RBAC e regras de negócio', async (t) => {
  await t.test('Visitante não pode publicar, editar, candidatar nem desistir', () => {
    assert.equal(podePublicar(null), false);
    assert.equal(podeCandidatar(null), false);
    assert.equal(podeEditarEmpresa(null, 'aurora-tech'), false);
    assert.equal(podeEditarVaga(null, { autorId: 'emp-1' }), false);
    assert.equal(podeDesistir(null, { pessoaId: 'cand-1' }), false);
  });

  await t.test('Apenas conta de empresa publica e edita seu próprio perfil', () => {
    assert.equal(podePublicar(candidata), false);
    assert.equal(podePublicar(anaEmpresa), true);
    assert.equal(podeEditarEmpresa(anaEmpresa, 'aurora-tech'), true);
    assert.equal(podeEditarEmpresa(anaEmpresa, 'nuvem-rosa'), false);
  });

  await t.test('Apenas a autora da vaga edita ou arquiva', () => {
    assert.equal(podeArquivar(anaEmpresa, { autorId: 'emp-1' }), true);
    assert.equal(podeEditarVaga(brunoEmpresa, { autorId: 'emp-1' }), false);
    assert.equal(podeArquivar(anaEmpresa, { autorId: null }), false);
  });

  await t.test('Apenas candidata se candidata e desiste das próprias candidaturas', () => {
    assert.equal(podeCandidatar(candidata), true);
    assert.equal(podeCandidatar(anaEmpresa), false);
    assert.equal(podeDesistir(candidata, { pessoaId: 'cand-1' }), true);
    assert.equal(podeDesistir(candidata, { pessoaId: 'outra' }), false);
  });
});

test('Validações Zod alinhadas à API', async (t) => {
  await t.test('EsquemaDaVaga valida limites de título e descrição', () => {
    const invalida = EsquemaDaVaga.safeParse({
      titulo: 'Dev',
      area: 'Front-end',
      senioridade: 'Júnior',
      local: 'Remoto',
      aceitaIniciante: true,
      descricao: 'Curta',
    });
    assert.equal(invalida.success, false);

    const valida = EsquemaDaVaga.safeParse({
      titulo: 'Pessoa Desenvolvedora Front-end Júnior',
      area: 'Front-end',
      senioridade: 'Júnior',
      local: 'Remoto',
      aceitaIniciante: true,
      descricao: 'Atuação em aplicações Next.js com mentoria para iniciantes.',
    });
    assert.equal(valida.success, true);
  });

  await t.test('EsquemaDaEmpresa exige site com https://', () => {
    const http = EsquemaDaEmpresa.safeParse({
      nome: 'Aurora Tech',
      site: 'http://aurora.tech',
      sobre: 'Empresa de tecnologia acolhedora para iniciantes.',
    });
    assert.equal(http.success, false);

    const https = EsquemaDaEmpresa.safeParse({
      nome: 'Aurora Tech',
      site: 'https://aurora.tech',
      sobre: 'Empresa de tecnologia acolhedora para iniciantes.',
    });
    assert.equal(https.success, true);
  });

  await t.test('EsquemaDoCadastro exige nome >= 3 e senha >= 8', () => {
    assert.equal(
      EsquemaDoCadastro.safeParse({
        nome: 'Ana',
        email: 'ana@exemplo.com',
        senha: '123',
      }).success,
      false,
    );
    const validacao = EsquemaDoCadastro.safeParse({
      nome: 'Ana Maria',
      email: 'ana@exemplo.com',
      senha: 'leque1234',
      papel: 'empresa',
    });
    assert.equal(validacao.success, true);
    if (validacao.success) {
      assert.equal('papel' in validacao.data, false);
    }
  });

  await t.test('EsquemaDoLogin valida e-mail e senha', () => {
    assert.equal(
      EsquemaDoLogin.safeParse({ email: 'carla@exemplo.com', senha: 'leque1234' }).success,
      true,
    );
  });

  await t.test('Limites exatos de caracteres da API (título 120, descrição 2000, sobre 600, senha 72)', () => {
    const baseVaga = {
      titulo: 'a'.repeat(120),
      area: 'Front-end',
      senioridade: 'Júnior',
      local: 'Remoto',
      aceitaIniciante: true,
      descricao: 'b'.repeat(2000),
    };
    assert.equal(EsquemaDaVaga.safeParse(baseVaga).success, true);
    assert.equal(EsquemaDaVaga.safeParse({ ...baseVaga, titulo: 'a'.repeat(121) }).success, false);
    assert.equal(EsquemaDaVaga.safeParse({ ...baseVaga, descricao: 'b'.repeat(2001) }).success, false);

    assert.equal(
      EsquemaDaEmpresa.safeParse({
        nome: 'Aurora Tech',
        site: 'https://aurora.tech',
        sobre: 'c'.repeat(600),
      }).success,
      true,
    );
    assert.equal(
      EsquemaDaEmpresa.safeParse({
        nome: 'Aurora Tech',
        site: 'https://aurora.tech',
        sobre: 'c'.repeat(601),
      }).success,
      false,
    );

    assert.equal(
      EsquemaDoCadastro.safeParse({
        nome: 'Carla Lima',
        email: 'carla@exemplo.com',
        senha: 's'.repeat(72),
      }).success,
      true,
    );
    assert.equal(
      EsquemaDoCadastro.safeParse({
        nome: 'Carla Lima',
        email: 'carla@exemplo.com',
        senha: 's'.repeat(73),
      }).success,
      false,
    );
  });

  await t.test('EsquemaDaCandidatura aceita até 20 habilidades e rejeita 21', () => {
    const vinte = Array.from({ length: 20 }, (_, i) => `Skill ${i + 1}`);
    const vinteEUma = [...vinte, 'Skill 21'];
    assert.equal(EsquemaDaCandidatura.safeParse({ habilidades: vinte }).success, true);
    assert.equal(EsquemaDaCandidatura.safeParse({ habilidades: vinteEUma }).success, false);
  });
});

test('Helpers de formulário (porCampo e valoresDe)', () => {
  const resultado = EsquemaDoLogin.safeParse({ email: 'invalido', senha: '123' });
  assert.equal(resultado.success, false);
  if (!resultado.success) {
    const erros = porCampo(resultado.error);
    assert.ok(erros.email);
    assert.ok(erros.senha);
  }

  const formData = new FormData();
  formData.append('titulo', 'Dev Júnior');
  formData.append('habilidades', 'React');
  formData.append('habilidades', 'TypeScript');

  assert.deepEqual(valoresDe(formData), {
    titulo: 'Dev Júnior',
    habilidades: 'React',
  });
});
