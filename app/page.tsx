import Link from 'next/link';
import { buscarNumeros } from '@/lib/api';

export default async function HomePage() {
  const numeros = await buscarNumeros();

  return (
    <div className="space-y-12 py-6 md:py-12">
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <p className="m-0 inline-block rounded-full border border-borda bg-superficie px-4 py-1 text-xs font-medium text-suave">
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
            className="rounded-xl bg-principal px-6 py-3 text-sm font-semibold text-fundo no-underline hover:opacity-90"
          >
            Explorar mural de vagas ({numeros.total})
          </Link>
          <Link
            href="/empresas"
            className="rounded-xl border border-borda-campo bg-fundo px-6 py-3 text-sm font-semibold text-principal no-underline hover:bg-superficie"
          >
            Ver empresas parceiras
          </Link>
        </div>
      </section>

      <section aria-label="Resumo da plataforma" className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-borda bg-superficie p-6">
          <p className="m-0 text-xs font-medium uppercase text-suave">Vagas abertas</p>
          <p className="m-0 mt-1 text-3xl font-bold text-principal">{numeros.total}</p>
          <p className="m-0 mt-2 text-sm text-suave">
            Atualizadas em tempo real pela API oficial do Leque de Vagas.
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
          <p className="m-0 text-xs font-medium uppercase text-suave">Transparência total</p>
          <p className="m-0 mt-1 text-3xl font-bold text-principal">3 perfis</p>
          <p className="m-0 mt-2 text-sm text-suave">
            Fluxo dedicado para visitantes, pessoas candidatas e empresas parceiras.
          </p>
        </div>
      </section>
    </div>
  );
}
