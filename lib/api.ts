import type {
  Candidatura,
  CandidaturaComVaga,
  CandidaturaEntrada,
  Empresa,
  EmpresaEntrada,
  Numeros,
  Pessoa,
  Vaga,
  VagaEntrada,
  VagaParcial,
} from '@/lib/tipos';

const API = 'https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/lequedevagas-web';

export type Gravou<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

async function ler<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  return resposta.json();
}

async function lerComCabecalhos<T>(
  caminho: string,
  etiqueta: string,
): Promise<{ dado: T; headers: Headers } | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  const dado: T = await resposta.json();
  return { dado, headers: resposta.headers };
}

async function gravar<T>(
  metodo: string,
  caminho: string,
  corpo?: unknown,
): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (resposta.status >= 500) {
    throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  }
  if (resposta.status === 204) return { ok: true, dado: null as T };
  const lido = await resposta.json();
  if (resposta.ok) return { ok: true, dado: lido };
  return {
    ok: false,
    status: resposta.status,
    erros: lido.campos ?? {},
    mensagem: lido.erro ?? 'Não foi possível concluir a operação.',
  };
}

export type FiltrosVagaQuery = {
  busca?: string;
  area?: string;
  senioridade?: string;
  iniciante?: boolean;
  empresa?: string;
  autor?: string;
  arquivada?: 'false' | 'true' | 'todas';
  pagina?: number;
  porPagina?: number;
};

function montarQueryVagas(filtros?: FiltrosVagaQuery): string {
  if (!filtros) return '';
  const params = new URLSearchParams();
  if (filtros.busca) params.set('busca', filtros.busca);
  if (filtros.area) params.set('area', filtros.area);
  if (filtros.senioridade) params.set('senioridade', filtros.senioridade);
  if (filtros.iniciante !== undefined) params.set('iniciante', String(filtros.iniciante));
  if (filtros.empresa) params.set('empresa', filtros.empresa);
  if (filtros.autor) params.set('autor', filtros.autor);
  if (filtros.arquivada) params.set('arquivada', filtros.arquivada);
  if (filtros.pagina) params.set('pagina', String(filtros.pagina));
  if (filtros.porPagina) params.set('porPagina', String(filtros.porPagina));
  const texto = params.toString();
  return texto ? `?${texto}` : '';
}

export async function listarVagas(filtros?: FiltrosVagaQuery): Promise<Vaga[]> {
  const query = montarQueryVagas(filtros);
  const lista = await ler<Vaga[]>(`/vagas${query}`, 'vagas');
  return lista ?? [];
}

export async function listarVagasPaginadas(
  filtros: FiltrosVagaQuery,
): Promise<{ vagas: Vaga[]; total: number; totalPaginas: number }> {
  const query = montarQueryVagas(filtros);
  const res = await lerComCabecalhos<Vaga[]>(`/vagas${query}`, 'vagas');
  if (!res) return { vagas: [], total: 0, totalPaginas: 1 };
  const total = Number(res.headers.get('X-Total') ?? res.dado.length);
  const totalPaginas = Math.max(1, Number(res.headers.get('X-Paginas') ?? 1));
  return { vagas: res.dado, total, totalPaginas };
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, 'vagas');
}

export async function guardarVaga(vaga: VagaEntrada): Promise<Gravou<Vaga>> {
  return gravar<Vaga>('POST', '/vagas', vaga);
}

export async function trocarVaga(id: string, vaga: VagaEntrada): Promise<Gravou<Vaga>> {
  return gravar<Vaga>('PUT', `/vagas/${encodeURIComponent(id)}`, vaga);
}

export async function mudarVaga(id: string, dados: VagaParcial): Promise<Gravou<Vaga>> {
  return gravar<Vaga>('PATCH', `/vagas/${encodeURIComponent(id)}`, dados);
}

export async function arquivarVaga(id: string): Promise<Gravou<Vaga>> {
  return mudarVaga(id, { arquivada: true });
}

export async function desarquivarVaga(id: string): Promise<Gravou<Vaga>> {
  return mudarVaga(id, { arquivada: false });
}

export async function apagarVaga(id: string): Promise<Gravou<null>> {
  return gravar<null>('DELETE', `/vagas/${encodeURIComponent(id)}`);
}

export async function listarVagasDoAutor(autorId: string): Promise<Vaga[]> {
  return listarVagas({ autor: autorId, arquivada: 'false' });
}

export async function listarArquivadasDoAutor(autorId: string): Promise<Vaga[]> {
  return listarVagas({ autor: autorId, arquivada: 'true' });
}

export async function listarEmpresas(): Promise<Empresa[]> {
  const lista = await ler<Empresa[]>('/empresas', 'empresas');
  return lista ?? [];
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  return ler<Empresa>(`/empresas/${encodeURIComponent(slug)}`, 'empresas');
}

export async function listarVagasDaEmpresa(slug: string): Promise<Vaga[]> {
  const lista = await ler<Vaga[]>(`/empresas/${encodeURIComponent(slug)}/vagas`, 'vagas');
  return lista ?? [];
}

export async function guardarEmpresa(
  slug: string,
  dados: EmpresaEntrada,
): Promise<Gravou<Empresa>> {
  return gravar<Empresa>('PUT', `/empresas/${encodeURIComponent(slug)}`, dados);
}

export async function conferirLogin(email: string, senha: string): Promise<Pessoa | null> {
  const res = await gravar<Pessoa>('POST', '/sessoes', { email, senha });
  if (!res.ok) return null;
  return res.dado;
}

export async function buscarPessoa(id: string): Promise<Pessoa | null> {
  const resposta = await fetch(`${API}/pessoas/${encodeURIComponent(id)}`, {
    cache: 'no-store',
  });
  if (resposta.status === 404) return null;
  if (!resposta.ok) throw new Error(`GET /pessoas/${id} respondeu ${resposta.status}`);
  return resposta.json();
}

export async function guardarPessoa(dados: {
  nome: string;
  email: string;
  senha: string;
}): Promise<Gravou<Pessoa>> {
  // Cadastro pelo site nunca envia "papel"; a API sempre cria como "candidata".
  return gravar<Pessoa>('POST', '/pessoas', {
    nome: dados.nome,
    email: dados.email,
    senha: dados.senha,
  });
}

export async function apagarPessoa(id: string): Promise<Gravou<null>> {
  return gravar<null>('DELETE', `/pessoas/${encodeURIComponent(id)}`);
}

export async function guardarCandidatura(
  vagaId: string,
  dados: CandidaturaEntrada,
): Promise<Gravou<Candidatura>> {
  return gravar<Candidatura>('POST', `/vagas/${encodeURIComponent(vagaId)}/candidaturas`, dados);
}

export async function listarCandidaturasDaVaga(vagaId: string): Promise<Candidatura[]> {
  const lista = await ler<Candidatura[]>(
    `/vagas/${encodeURIComponent(vagaId)}/candidaturas`,
    'candidaturas',
  );
  return lista ?? [];
}

export async function listarCandidaturasDe(pessoaId: string): Promise<CandidaturaComVaga[]> {
  const lista = await ler<CandidaturaComVaga[]>(
    `/pessoas/${encodeURIComponent(pessoaId)}/candidaturas`,
    'candidaturas',
  );
  return lista ?? [];
}

export async function buscarCandidatura(id: string): Promise<CandidaturaComVaga | undefined> {
  return ler<CandidaturaComVaga>(`/candidaturas/${encodeURIComponent(id)}`, 'candidaturas');
}

export async function apagarCandidatura(id: string): Promise<Gravou<null>> {
  return gravar<null>('DELETE', `/candidaturas/${encodeURIComponent(id)}`);
}

export async function buscarNumeros(): Promise<Numeros> {
  const numeros = await ler<Numeros>('/numeros', 'vagas');
  return (
    numeros ?? {
      total: 0,
      aceitamIniciante: 0,
      arquivadas: 0,
      porArea: {},
      porSenioridade: {},
    }
  );
}
