export type LinhaCsvCandidatura = {
  vagaTitulo: string;
  vagaArea: string;
  vagaSenioridade: string;
  vagaArquivada: boolean;
  candidataNome: string;
  candidataEmail: string;
  habilidades: string[];
  enviadaEm: string;
};

export function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function escaparRegex(texto: string): string {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function termoNoTexto(termo: string, textoNormalizado: string): boolean {
  const limpo = normalizarTexto(termo.trim());
  if (!limpo) return false;
  const padrao = new RegExp(`(^|[^a-z0-9])${escaparRegex(limpo)}([^a-z0-9]|$)`);
  return padrao.test(textoNormalizado);
}

export function extrairHabilidadesCitadas(
  habilidades: readonly string[],
  textoDaVaga: string,
): string[] {
  const textoNormalizado = normalizarTexto(textoDaVaga);
  return habilidades.filter((habilidade) => {
    const partes = habilidade
      .split('&')
      .map((p) => p.trim())
      .filter(Boolean);
    return partes.some((parte) => termoNoTexto(parte, textoNormalizado));
  });
}

export function escaparCelulaCsv(valor: string): string {
  const limpo = valor.replace(/\r\n|\r|\n/g, ' ').trim();
  // Neutraliza injeção de fórmulas em planilhas quando abre em Excel/LibreOffice
  const protegido = /^[=+\-@\t]/.test(limpo) ? `'${limpo}` : limpo;
  return `"${protegido.replace(/"/g, '""')}"`;
}

export function gerarCsvCandidaturas(linhas: LinhaCsvCandidatura[]): string {
  const cabecalho = [
    'Vaga',
    'Área',
    'Senioridade',
    'Status da vaga',
    'Candidata',
    'E-mail',
    'Habilidades',
    'Enviada em',
  ];

  const registros = linhas.map((item) => {
    const data = new Date(item.enviadaEm);
    const dataFormatada = Number.isNaN(data.getTime())
      ? item.enviadaEm
      : data.toLocaleDateString('pt-BR');

    return [
      escaparCelulaCsv(item.vagaTitulo),
      escaparCelulaCsv(item.vagaArea),
      escaparCelulaCsv(item.vagaSenioridade),
      escaparCelulaCsv(item.vagaArquivada ? 'Arquivada' : 'Aberta'),
      escaparCelulaCsv(item.candidataNome),
      escaparCelulaCsv(item.candidataEmail),
      escaparCelulaCsv(item.habilidades.join('; ')),
      escaparCelulaCsv(dataFormatada),
    ].join(',');
  });

  return `\uFEFF${[cabecalho.map(escaparCelulaCsv).join(','), ...registros].join('\r\n')}`;
}
