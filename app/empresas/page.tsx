import Link from 'next/link';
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

  return (
    <div className="space-y-6">
      <div className="border-b border-borda pb-5">
        <h1 className="m-0 text-3xl font-bold text-principal">Empresas parceiras</h1>
        <p className="m-0 mt-1 text-sm text-suave">
          Veja a história e as vagas abertas de cada organização cadastrada.
        </p>
      </div>

      <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
        {empresas.map((empresa) => {
          const quantas = vagas.filter((vaga) => vaga.empresaSlug === empresa.slug).length;
          return (
            <li
              key={empresa.slug}
              className="rounded-xl border border-borda bg-superficie transition-colors hover:border-borda-campo"
            >
              <Link
                href={`/empresas/${empresa.slug}`}
                className="block space-y-1 px-4 py-3.5 text-principal no-underline"
              >
                <span className="block text-base font-bold text-principal">
                  {empresa.nome}
                </span>
                <span className="block text-sm text-suave">
                  {quantas === 1 ? '1 vaga aberta' : `${quantas} vagas abertas`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
