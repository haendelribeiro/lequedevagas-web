import Link from 'next/link';
import EstatisticasMercado from '@/components/EstatisticasMercado';
import { buscarNumeros, listarEmpresas } from '@/lib/api';
import { AREAS } from '@/lib/tipos';

export default async function HomePage() {
  const [numeros, empresas] = await Promise.all([buscarNumeros(), listarEmpresas()]);

  return (
    <div className="space-y-12 py-4 md:py-10">
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <p className="m-0 inline-block rounded-full border border-borda bg-destaque-fundo px-4 py-1 text-xs font-semibold text-destaque">
          Plataforma de vagas de tech para quem está migrando de carreira
        </p>

        <h1 className="m-0 text-3xl font-extrabold tracking-tight text-principal sm:text-5xl">
          Oportunidades de entrada em tecnologia sem requisitos irreais
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-suave sm:text-lg">
          Filtre com um clique vagas que aceitam iniciantes, conheça as empresas recrutadoras e acompanhe suas candidaturas em um só lugar.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/vagas"
            className="rounded-xl bg-destaque px-6 py-3 text-sm font-semibold text-sobre-destaque no-underline transition hover:opacity-90"
          >
            Explorar mural de vagas ({numeros.total})
          </Link>
          <Link
            href="/vagas?iniciante=true"
            className="rounded-xl border border-borda bg-sucesso-fundo px-5 py-3 text-sm font-semibold text-sucesso no-underline transition hover:opacity-90"
          >
            Só para iniciantes ({numeros.aceitamIniciante})
          </Link>
          <Link
            href="/empresas"
            className="rounded-xl border border-borda-campo bg-fundo px-5 py-3 text-sm font-semibold text-principal no-underline hover:bg-superficie"
          >
            Ver empresas parceiras
          </Link>
        </div>

        <nav aria-label="Atalhos por área tecnológica" className="flex flex-wrap justify-center gap-2 pt-2">
          {AREAS.map((area) => {
            const qtd = numeros.porArea[area] ?? 0;
            return (
              <Link
                key={area}
                href={`/vagas?area=${encodeURIComponent(area)}`}
                className="rounded-full border border-borda bg-superficie px-3 py-1 text-xs font-medium text-principal no-underline transition-colors hover:border-destaque hover:bg-destaque-fundo hover:text-destaque"
              >
                {area} · {qtd}
              </Link>
            );
          })}
        </nav>
      </section>

      <section aria-label="Resumo da plataforma" className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-borda bg-superficie p-6">
          <p className="m-0 text-xs font-medium uppercase text-suave">Vagas abertas</p>
          <p className="m-0 mt-1 text-3xl font-bold text-destaque">{numeros.total}</p>
          <p className="m-0 mt-2 text-sm text-suave">
            Atualizadas pela API oficial do Leque de Vagas com revalidação sob demanda.
          </p>
        </div>

        <div className="rounded-2xl border border-borda bg-superficie p-6">
          <p className="m-0 text-xs font-medium uppercase text-suave">Aceitam iniciantes</p>
          <p className="m-0 mt-1 text-3xl font-bold text-sucesso">{numeros.aceitamIniciante}</p>
          <p className="m-0 mt-2 text-sm text-suave">
            Filtro compartilhável na URL para quem está começando na área.
          </p>
        </div>

        <div className="rounded-2xl border border-borda bg-superficie p-6">
          <p className="m-0 text-xs font-medium uppercase text-suave">Empresas parceiras</p>
          <p className="m-0 mt-1 text-3xl font-bold text-principal">{empresas.length}</p>
          <p className="m-0 mt-2 text-sm text-suave">
            Perfis públicos com história, site oficial e vagas abertas organizadas.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl">
        <EstatisticasMercado numeros={numeros} />
      </div>
    </div>
  );
}
