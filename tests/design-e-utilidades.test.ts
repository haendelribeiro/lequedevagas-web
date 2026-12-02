import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  escaparCelulaCsv,
  extrairHabilidadesCitadas,
  gerarCsvCandidaturas,
  normalizarTexto,
} from '../lib/utilidades.ts';

function luminanciaRelativa(hex: string): number {
  const canais = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * canais[0] + 0.7152 * canais[1] + 0.0722 * canais[2];
}

function razaoContraste(hexA: string, hexB: string): number {
  const l1 = luminanciaRelativa(hexA);
  const l2 = luminanciaRelativa(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function extrairTokensCss(bloco: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  for (const match of bloco.matchAll(/--color-([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[match[1]] = match[2].toLowerCase();
  }
  return tokens;
}

function listarTsxEm(diretorio: string): string[] {
  const arquivos: string[] = [];
  for (const entrada of fs.readdirSync(diretorio, { withFileTypes: true })) {
    const completo = path.join(diretorio, entrada.name);
    if (entrada.isDirectory()) {
      arquivos.push(...listarTsxEm(completo));
    } else if (entrada.isFile() && entrada.name.endsWith('.tsx')) {
      arquivos.push(completo);
    }
  }
  return arquivos;
}

test('Utilidades de texto, habilidades citadas e CSV seguro', async (t) => {
  await t.test('normalizarTexto remove acentos e padroniza caixa', () => {
    assert.equal(normalizarTexto('São Paulo · Júnior · Ágil'), 'sao paulo · junior · agil');
  });

  await t.test('extrairHabilidadesCitadas identifica tecnologias sem falsos positivos', () => {
    const citadas = extrairHabilidadesCitadas(
      ['HTML & CSS', 'TypeScript', 'React', 'Python', 'Next.js'],
      'Vaga para atuar com React, TypeScript e Next.js em equipe ágil com HTML semântico.',
    );
    assert.deepEqual(citadas, ['HTML & CSS', 'TypeScript', 'React', 'Next.js']);
  });

  await t.test('escaparCelulaCsv protege contra formula injection e aspas', () => {
    assert.equal(escaparCelulaCsv('=CMD()'), `"'=CMD()"`);
    assert.equal(escaparCelulaCsv('+1+1'), `"'+1+1"`);
    assert.equal(escaparCelulaCsv('-teste'), `"'-teste"`);
    assert.equal(escaparCelulaCsv('@SUM(A1)'), `"'@SUM(A1)"`);
    assert.equal(escaparCelulaCsv('Ana "Dev"\nSP'), `"Ana ""Dev"" SP"`);
  });

  await t.test('gerarCsvCandidaturas inclui BOM UTF-8 e preserva colunas reais', () => {
    const csv = gerarCsvCandidaturas([
      {
        vagaTitulo: 'Dev Front-end Júnior',
        vagaArea: 'Front-end',
        vagaSenioridade: 'Júnior',
        vagaArquivada: false,
        candidataNome: 'Carla Lima',
        candidataEmail: 'carla@exemplo.com',
        habilidades: ['React', 'TypeScript'],
        enviadaEm: '2026-10-15T12:00:00.000Z',
      },
    ]);
    assert.equal(csv.startsWith('\uFEFF'), true);
    assert.match(csv, /"Dev Front-end Júnior","Front-end","Júnior","Aberta","Carla Lima"/);
    assert.match(csv, /"React; TypeScript"/);
  });
});

test('Auditoria automatizada de design tokens e contraste WCAG 2.1', async (t) => {
  const css = fs.readFileSync(path.join(process.cwd(), 'app', 'globals.css'), 'utf8');

  const temaMatch = css.match(/@theme\s*\{([^}]+)\}/);
  const claroMatch = css.match(/:root\[data-tema='claro'\]\s*\{([^}]+)\}/);
  const escuroMediaMatch = css.match(
    /@media\s*\(prefers-color-scheme:\s*dark\)\s*\{\s*:root:not\(\[data-tema='claro'\]\)\s*\{([^}]+)\}\s*\}/,
  );
  const escuroAttrMatch = css.match(/:root\[data-tema='escuro'\]\s*\{([^}]+)\}/);

  assert.ok(temaMatch, '@theme deve existir em app/globals.css');
  assert.ok(claroMatch, 'Bloco [data-tema="claro"] deve existir em app/globals.css');
  assert.ok(escuroMediaMatch, 'Bloco dark @media deve existir em app/globals.css');
  assert.ok(escuroAttrMatch, 'Bloco [data-tema="escuro"] deve existir em app/globals.css');

  const tokensClaro = extrairTokensCss(temaMatch[1]);
  const tokensClaroAttr = extrairTokensCss(claroMatch[1]);
  const tokensEscuroMedia = extrairTokensCss(escuroMediaMatch[1]);
  const tokensEscuroAttr = extrairTokensCss(escuroAttrMatch[1]);

  await t.test('Tokens dos blocos claro/escuro por preferência e atributo ficam sincronizados', () => {
    assert.deepEqual(tokensClaro, tokensClaroAttr);
    assert.deepEqual(tokensEscuroMedia, tokensEscuroAttr);
    assert.deepEqual(Object.keys(tokensClaro).sort(), Object.keys(tokensEscuroAttr).sort());
  });

  await t.test('Todos os pares texto/fundo e borda de campo passam nos mínimos WCAG em Claro e Escuro', () => {
    const modos: Array<[string, Record<string, string>]> = [
      ['claro', tokensClaro],
      ['escuro', tokensEscuroAttr],
    ];

    for (const [modo, T] of modos) {
      const paresTexto: Array<[string, string]> = [
        ['principal', 'fundo'],
        ['principal', 'superficie'],
        ['principal', 'superficie-hover'],
        ['principal', 'campo'],
        ['suave', 'fundo'],
        ['suave', 'superficie'],
        ['suave', 'superficie-hover'],
        ['suave', 'campo'],
        ['sobre-acao', 'acao'],
        ['sucesso', 'sucesso-fundo'],
        ['sucesso', 'superficie'],
        ['erro', 'fundo'],
        ['erro', 'erro-fundo'],
        ['aviso', 'aviso-fundo'],
        ['aviso', 'superficie'],
        ['destaque', 'fundo'],
        ['destaque', 'superficie'],
        ['destaque', 'destaque-fundo'],
        ['sobre-destaque', 'destaque'],
        ['foco', 'fundo'],
      ];

      for (const [frente, fundo] of paresTexto) {
        const razao = razaoContraste(T[frente], T[fundo]);
        assert.ok(
          razao >= 4.5,
          `Contraste insuficiente em ${modo} para ${frente} (${T[frente]}) sobre ${fundo} (${T[fundo]}): ${razao.toFixed(2)}`,
        );
      }

      for (const fundo of ['fundo', 'superficie', 'campo']) {
        const razaoBorda = razaoContraste(T['borda-campo'], T[fundo]);
        assert.ok(
          razaoBorda >= 3.0,
          `Contraste de borda-campo insuficiente em ${modo} sobre ${fundo}: ${razaoBorda.toFixed(2)}`,
        );
      }
    }
  });

  await t.test('Componentes UI (.tsx) não usam cores hex nem classes de paleta padrão Tailwind', () => {
    const arquivos = [
      ...listarTsxEm(path.join(process.cwd(), 'app')),
      ...listarTsxEm(path.join(process.cwd(), 'components')),
    ].filter((arq) => !arq.endsWith('opengraph-image.tsx'));

    const padraoPaleta =
      /\b(?:bg|text|border|ring|accent|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/;
    const padraoHex = /#[0-9a-fA-F]{3,8}\b/;

    for (const arquivo of arquivos) {
      const conteudo = fs.readFileSync(arquivo, 'utf8');
      assert.equal(
        padraoPaleta.test(conteudo),
        false,
        `Classe de paleta padrão encontrada em ${arquivo}`,
      );
      assert.equal(
        padraoHex.test(conteudo),
        false,
        `Cor hex hardcoded encontrada em ${arquivo}`,
      );
    }
  });
});
