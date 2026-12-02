import Link from 'next/link';
import EstatisticasMercado from '@/components/EstatisticasMercado';
import {
  IconeBrilho,
  IconeEmpresa,
  IconeMaleta,
  IconeSeta,
} from '@/components/Icones';
import { buscarNumeros, listarEmpresas } from '@/lib/api';
import { AREAS } from '@/lib/tipos';

export default async function HomePage() {
  const [numeros, empresas] = await Promise.all([buscarNumeros(), listarEmpresas()]);

  return (
    <div className="space-y-12 py-2 md:py-8">
      <section className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-borda bg-linear-to-b from-destaque-fundo/55 via-superficie to-fundo px-6 py-10 text-center sm:px-10 sm:py-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-borda bg-campo px-4 py-1.5 text-xs font-semibold text-destaque shadow-xs">
            <IconeBrilho tamanho={14} />
            <span>Plataforma de vagas de tech para quem está migrando de carreira</span>
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-principal sm:text-5xl sm:leading-[1.12]">
            Oportunidades de entrada em tecnologia sem requisitos irreais
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-suave sm:text-lg">
            Filtre com um clique vagas que aceitam iniciantes, conheça as empresas recrutadoras e acompanhe suas candidaturas em um só lugar.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/vagas"
              className="inline-flex items-center gap-2 rounded-xl bg-acao px-6 py-3 text-sm font-semibold text-sobre-acao no-underline shadow-xs transition hover:opacity-90"
            >
              <span>Explorar mural de vagas ({numeros.total})</span>
              <IconeSeta direcao="direita" tamanho={15} />
            </Link>
            <Link
              href="/vagas?iniciante=true"
              className="inline-flex items-center gap-2 rounded-xl border border-borda-campo bg-campo px-5 py-3 text-sm font-semibold text-principal no-underline transition hover:bg-superficie-hover"
            >
              <IconeBrilho tamanho={15} className="text-sucesso" />
              <span>Só para iniciantes ({numeros.aceitamIniciante})</span>
            </Link>
          </div>

          <nav
            aria-label="Atalhos por área tecnológica"
            className="flex flex-wrap justify-center gap-2 pt-2"
          >
            {AREAS.map((area) => {
              const qtd = numeros.porArea[area] ?? 0;
              return (
                <Link
                  key={area}
                  href={`/vagas?area=${encodeURIComponent(area)}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-borda bg-campo px-3.5 py-1 text-xs font-medium text-principal no-underline transition-colors hover:border-destaque hover:bg-destaque-fundo hover:text-destaque"
                >
                  <span>{area}</span>
                  <span className="font-mono text-[11px] text-suave">{qtd}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section aria-label="Resumo da plataforma" className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-2 rounded-2xl border border-borda bg-superficie p-6">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-suave">
            <span>Vagas abertas</span>
            <IconeMaleta tamanho={16} className="text-destaque" />
          </div>
          <p className="font-mono text-3xl font-bold tabular-nums text-destaque">
            {numeros.total}
          </p>
          <p className="text-sm leading-relaxed text-suave">
            Atualizadas pela API oficial do Leque de Vagas com revalidação sob demanda.
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-borda bg-superficie p-6">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-suave">
            <span>Aceitam iniciantes</span>
            <IconeBrilho tamanho={16} className="text-sucesso" />
          </div>
          <p className="font-mono text-3xl font-bold tabular-nums text-sucesso">
            {numeros.aceitamIniciante}
          </p>
          <p className="text-sm leading-relaxed text-suave">
            Filtro compartilhável na URL para quem está começando na área.
          </p>
        </div>

        <Link
          href="/empresas"
          className="group flex flex-col gap-2 rounded-2xl border border-borda bg-superficie p-6 no-underline transition-colors hover:border-borda-campo hover:bg-superficie-hover"
        >
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-suave">
            <span>Empresas parceiras</span>
            <IconeEmpresa tamanho={16} className="text-principal" />
          </div>
          <p className="font-mono text-3xl font-bold tabular-nums text-principal">
            {empresas.length}
          </p>
          <p className="text-sm leading-relaxed text-suave group-hover:text-principal">
            Perfis públicos com história, site oficial e vagas abertas organizadas →
          </p>
        </Link>
      </section>

      <div className="mx-auto max-w-4xl">
        <EstatisticasMercado numeros={numeros} modo="completo" />
      </div>
    </div>
  );
}
