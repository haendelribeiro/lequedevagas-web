import { NextResponse } from 'next/server';
import { usuarioAtual } from '@/lib/sessao';

export const dynamic = 'force-dynamic';

export async function GET() {
  const quem = await usuarioAtual();
  return NextResponse.json(
    { quem },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
