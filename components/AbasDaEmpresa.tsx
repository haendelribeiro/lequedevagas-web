'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import type { Empresa, Vaga } from '@/lib/tipos';

const ABAS = ['sobre', 'vagas'] as const;
type Aba = (typeof ABAS)[number];

type Props = {
  empresa: Empresa;
  vagas: Vaga[];
  abaInicial?: Aba;
};

export default function AbasDaEmpresa({ empresa, vagas, abaInicial = 'sobre' }: Props) {
  const vagasAbertas = vagas.filter((vaga) => !vaga.arquivada);
  const [aba, setAba] = useState<Aba>(abaInicial);
  const id = useId();
  const refs = useRef<Record<Aba, HTMLButtonElement | null>>({
    sobre: null,
    vagas: null,
  });

  function lidarComTecla(indiceAtual: number, evento: React.KeyboardEvent<HTMLButtonElement>) {
    let proximo = -1;
    if (evento.key === 'ArrowRight') {
      proximo = (indiceAtual + 1) % ABAS.length;
    } else if (evento.key === 'ArrowLeft') {
      proximo = (indiceAtual - 1 + ABAS.length) % ABAS.length;
    }

    if (proximo !== -1) {
      evento.preventDefault();
      const nomeProximo = ABAS[proximo];
      setAba(nomeProximo);
      refs.current[nomeProximo]?.focus();
    }
  }

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label={`Sobre a ${empresa.nome}`}
        className="flex gap-4 border-b border-borda"
      >
        {ABAS.map((nome, indice) => {
          const selecionada = aba === nome;
          const rotulo = nome === 'sobre' ? 'Sobre a empresa' : `Vagas abertas (${vagasAbertas.length})`;
          return (
            <button
              key={nome}
              ref={(el) => {
                refs.current[nome] = el;
              }}
              id={`${id}-${nome}`}
              type="button"
              role="tab"
              aria-selected={selecionada}
              aria-controls={`${id}-painel`}
              tabIndex={selecionada ? 0 : -1}
              onClick={() => setAba(nome)}
              onKeyDown={(e) => lidarComTecla(indice, e)}
              className="-mb-px cursor-pointer border-b-2 border-transparent pb-3 text-sm font-medium text-suave transition-colors hover:text-principal aria-selected:border-acao aria-selected:font-semibold aria-selected:text-destaque"
            >
              {rotulo}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-painel`}
        aria-labelledby={`${id}-${aba}`}
        tabIndex={0}
        className="rounded-2xl border border-borda bg-superficie p-6"
      >
        {aba === 'sobre' ? (
          <div className="space-y-3">
            <h2 className="mt-0 text-lg font-bold text-principal">Sobre a {empresa.nome}</h2>
            <p className="text-sm leading-relaxed text-suave">{empresa.sobre}</p>
            <p className="m-0 pt-1 text-sm">
              <a
                href={empresa.site}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-principal"
              >
                Visitar site oficial →
              </a>
            </p>
          </div>
        ) : vagasAbertas.length === 0 ? (
          <div className="space-y-3 py-6 text-center">
            <p className="m-0 text-sm text-suave">
              Nenhuma vaga aberta nesta empresa no momento.
            </p>
            <Link
              href={`/vagas?empresa=${empresa.slug}`}
              className="inline-flex items-center justify-center rounded-lg border border-borda-campo bg-campo px-3 py-1.5 text-xs font-semibold text-principal no-underline hover:bg-superficie-hover"
            >
              Ver vagas no mural →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col justify-between gap-3 border-b border-borda pb-3 sm:flex-row sm:items-center">
              <p className="m-0 text-sm text-suave">
                {vagasAbertas.length === 1
                  ? '1 vaga aberta publicada pela empresa'
                  : `${vagasAbertas.length} vagas abertas publicadas pela empresa`}
              </p>
              <Link
                href={`/vagas?empresa=${empresa.slug}`}
                className="inline-flex w-fit items-center justify-center rounded-lg border border-borda-campo bg-campo px-3 py-1.5 text-xs font-semibold text-principal no-underline hover:bg-superficie-hover"
              >
                Abrir vagas no mural →
              </Link>
            </div>
            <ul className="m-0 list-none space-y-3 p-0">
              {vagasAbertas.map((vaga) => (
                <li
                  key={vaga.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-borda bg-fundo p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="m-0 text-base font-semibold text-principal">
                      <Link href={`/vagas/${vaga.id}`} className="text-principal no-underline hover:underline">
                        {vaga.titulo}
                      </Link>
                    </h3>
                    <p className="m-0 mt-1 text-xs text-suave">
                      {vaga.local} · {vaga.area} · {vaga.senioridade}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {vaga.aceitaIniciante && (
                      <span className="rounded-full bg-sucesso-fundo px-2.5 py-0.5 text-xs font-medium text-sucesso">
                        Aceita iniciante
                      </span>
                    )}
                    <Link
                      href={`/vagas/${vaga.id}`}
                      className="rounded-lg border border-borda-campo px-3 py-1.5 text-xs font-medium text-principal no-underline hover:bg-superficie"
                    >
                      Ver vaga
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
