import { NextResponse } from 'next/server';
import {
  buscarVaga,
  listarCandidaturasDaVaga,
  listarCandidaturasDe,
} from '@/lib/api';
import { podeCandidatar, podeEditarVaga } from '@/lib/permissoes';
import { usuarioAtual } from '@/lib/sessao';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);

  if (!vaga) {
    return NextResponse.json(
      { quem, donaDaVaga: false, candidata: false, jaCandidatada: false, candidaturasRecebidas: [] },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const donaDaVaga = podeEditarVaga(quem, vaga);
  const candidata = podeCandidatar(quem);

  const [candidaturasRecebidas, minhasCandidaturas] = await Promise.all([
    donaDaVaga ? listarCandidaturasDaVaga(vaga.id) : Promise.resolve([]),
    candidata ? listarCandidaturasDe(quem.id) : Promise.resolve([]),
  ]);

  const jaCandidatada = minhasCandidaturas.some((c) => c.vagaId === vaga.id);

  return NextResponse.json(
    {
      quem,
      donaDaVaga,
      candidata,
      jaCandidatada,
      candidaturasRecebidas,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
