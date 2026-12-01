'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import Botao from '@/components/ui/Botao';
import { useFavoritos } from '@/lib/favoritos';
import type { Vaga } from '@/lib/tipos';

type Props = {
  todasVagas: Vaga[];
};

export default function ModalVagasSalvas({ todasVagas }: Props) {
  const [aberto, setAberto] = useState(false);
  const { favoritosIds, remover } = useFavoritos();
  const tituloId = useId();

  const vagasSalvas = todasVagas.filter((v) => favoritosIds.includes(v.id));

  return (
    <>
      <Botao variante="secundario" onClick={() => setAberto(true)} className="text-xs">
        Vagas salvas ({vagasSalvas.length})
      </Botao>

      {aberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-principal/40 p-4 backdrop-blur-xs"
          onClick={() => setAberto(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={tituloId}
            className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-2xl border border-borda-campo bg-fundo p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borda pb-3">
              <h2 id={tituloId} className="m-0 text-lg font-bold text-principal">
                Minhas vagas salvas ({vagasSalvas.length})
              </h2>
              <Botao
                variante="secundario"
                onClick={() => setAberto(false)}
                aria-label="Fechar janela de vagas salvas"
                className="px-2.5 py-1 text-xs"
              >
                Fechar
              </Botao>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {vagasSalvas.length === 0 ? (
                <p className="m-0 py-6 text-center text-sm text-suave">
                  Você ainda não salvou nenhuma vaga. Clique na estrela dos cards para guardar oportunidades aqui.
                </p>
              ) : (
                <ul className="m-0 list-none space-y-2.5 p-0">
                  {vagasSalvas.map((vaga) => (
                    <li
                      key={vaga.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-borda bg-superficie p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/vagas/${vaga.id}`}
                          onClick={() => setAberto(false)}
                          className="block truncate text-sm font-semibold text-principal no-underline hover:underline"
                        >
                          {vaga.titulo}
                        </Link>
                        <p className="m-0 text-xs text-suave">
                          {vaga.empresa} · {vaga.local}
                        </p>
                      </div>
                      <Botao
                        variante="perigo"
                        onClick={() => remover(vaga.id)}
                        className="px-2.5 py-1 text-xs"
                      >
                        Remover
                      </Botao>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
