'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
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
  const botaoAbrirRef = useRef<HTMLButtonElement>(null);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);

  const vagasSalvas = todasVagas.filter((v) => favoritosIds.includes(v.id));
  const idsIndisponiveis = favoritosIds.filter(
    (id) => !todasVagas.some((v) => v.id === id),
  );

  const fechar = useCallback(() => {
    setAberto(false);
    requestAnimationFrame(() => {
      botaoAbrirRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!aberto) return;

    botaoFecharRef.current?.focus();

    function aoPressionarTecla(evento: KeyboardEvent) {
      if (evento.key === 'Escape') {
        evento.preventDefault();
        fechar();
      }
    }

    window.addEventListener('keydown', aoPressionarTecla);
    return () => window.removeEventListener('keydown', aoPressionarTecla);
  }, [aberto, fechar]);

  function limparIndisponiveis() {
    for (const id of idsIndisponiveis) {
      remover(id);
    }
  }

  return (
    <>
      <Botao
        ref={botaoAbrirRef}
        variante="secundario"
        onClick={() => setAberto(true)}
        aria-haspopup="dialog"
        aria-expanded={aberto}
        className="text-xs"
      >
        Vagas salvas ({vagasSalvas.length})
      </Botao>

      {aberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-principal/40 p-4 backdrop-blur-xs"
          onClick={fechar}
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
                ref={botaoFecharRef}
                variante="secundario"
                onClick={fechar}
                aria-label="Fechar janela de vagas salvas"
                className="px-2.5 py-1 text-xs"
              >
                Fechar
              </Botao>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {idsIndisponiveis.length > 0 && (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-borda bg-aviso-fundo p-3 text-xs text-aviso"
                >
                  <span>
                    {idsIndisponiveis.length}{' '}
                    {idsIndisponiveis.length === 1
                      ? 'vaga salva anteriormente foi arquivada ou removida.'
                      : 'vagas salvas anteriormente foram arquivadas ou removidas.'}
                  </span>
                  <button
                    type="button"
                    onClick={limparIndisponiveis}
                    className="cursor-pointer rounded border border-borda bg-fundo px-2 py-0.5 font-semibold text-principal hover:bg-superficie"
                  >
                    Limpar indisponíveis
                  </button>
                </div>
              )}

              {vagasSalvas.length === 0 ? (
                <p className="m-0 py-6 text-center text-sm text-suave">
                  Você ainda não salvou nenhuma vaga aberta. Clique na estrela dos cards para guardar oportunidades aqui.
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
                          onClick={fechar}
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
