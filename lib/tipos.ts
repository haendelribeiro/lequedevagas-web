export const AREAS = ['Front-end', 'Back-end', 'Dados', 'QA', 'Design'] as const;
export type AreaTech = (typeof AREAS)[number];

export const SENIORIDADES = ['Estágio', 'Júnior', 'Pleno'] as const;
export type Senioridade = (typeof SENIORIDADES)[number];

export const HABILIDADES_SUGERIDAS = [
  'HTML & CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'SQL',
  'Python',
  'Git & GitHub',
  'Testes automatizados',
  'Figma',
] as const;

export type Vaga = {
  id: string;
  titulo: string;
  empresa: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  publicadaEm: string;
  arquivada: boolean;
  autorId: string | null;
};

export type VagaEntrada = {
  titulo: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  autorId?: string | null;
};

export type VagaParcial = Partial<Omit<VagaEntrada, 'autorId'>> & {
  arquivada?: boolean;
};

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type EmpresaEntrada = {
  nome: string;
  sobre: string;
  site: string;
};

export type Papel = 'candidata' | 'empresa';

export type Pessoa = {
  id: string;
  nome: string;
  email: string;
  papel: Papel;
  empresaSlug: string | null;
};

export type Candidatura = {
  id: string;
  vagaId: string;
  pessoaId: string | null;
  nome: string;
  email: string;
  habilidades: string[];
  enviadaEm: string;
};

export type CandidaturaComVaga = Candidatura & {
  vaga: {
    id: string;
    titulo: string;
    empresa: string;
  } | null;
};

export type CandidaturaEntrada = {
  nome: string;
  email: string;
  habilidades?: string[];
  pessoaId?: string | null;
};

export type Numeros = {
  total: number;
  aceitamIniciante: number;
  arquivadas: number;
  porArea: Record<string, number>;
  porSenioridade: Record<string, number>;
};

export type Estado = {
  ok: boolean;
  erros: Record<string, string>;
  valores: Record<string, string>;
  mensagem?: string;
};

export const ESTADO_INICIAL: Estado = {
  ok: false,
  erros: {},
  valores: {},
};
