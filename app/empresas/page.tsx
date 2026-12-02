import BuscaEmpresas, { type EmpresaResumo } from '@/components/BuscaEmpresas';
import { listarEmpresas, listarVagas } from '@/lib/api';

export const metadata = {
  title: 'Empresas · Leque de Vagas',
  description: 'Conheça as empresas que publicam vagas de entrada no Leque de Vagas.',
};

export default async function EmpresasPage() {
  const [empresas, vagas] = await Promise.all([
    listarEmpresas(),
    listarVagas({ arquivada: 'false', porPagina: 50 }),
  ]);

  const empresasComResumo: EmpresaResumo[] = empresas.map((empresa) => ({
    ...empresa,
    vagasAbertas: vagas.filter((vaga) => vaga.empresaSlug === empresa.slug).length,
  }));

  return (
    <div className="space-y-6">
      <div className="border-b border-borda pb-5">
        <h1 className="m-0 text-3xl font-bold text-principal">Empresas parceiras</h1>
        <p className="m-0 mt-1 text-sm text-suave">
          Veja a história, pesquise por nome e acesse as vagas abertas de cada organização cadastrada.
        </p>
      </div>

      <BuscaEmpresas empresas={empresasComResumo} />
    </div>
  );
}
