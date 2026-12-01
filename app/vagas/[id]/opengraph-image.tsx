import { ImageResponse } from 'next/og';
import { buscarVaga } from '@/lib/api';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Image({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090b',
          padding: '60px',
          color: '#fafafa',
          fontFamily: 'sans-serif',
          border: '16px solid #27272a',
        }}
      >
        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>
          💼 Leque de Vagas
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '12px', fontSize: '20px' }}>
            <span style={{ backgroundColor: '#18181b', padding: '6px 16px', borderRadius: '8px' }}>
              {vaga?.empresa || 'Empresa Parceira'}
            </span>
            {vaga?.aceitaIniciante && (
              <span
                style={{
                  backgroundColor: '#14532d',
                  color: '#bbf7d0',
                  padding: '6px 16px',
                  borderRadius: '8px',
                }}
              >
                Aceita iniciante
              </span>
            )}
            <span style={{ backgroundColor: '#18181b', padding: '6px 16px', borderRadius: '8px' }}>
              {vaga?.senioridade || 'Júnior'}
            </span>
          </div>

          <div style={{ fontSize: '52px', fontWeight: 'bold', lineHeight: 1.15 }}>
            {vaga?.titulo || 'Oportunidade em Tecnologia'}
          </div>

          <div style={{ fontSize: '24px', color: '#a1a1aa' }}>
            {vaga?.local || 'Remoto'} · {vaga?.area || 'Tecnologia'}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '18px',
            color: '#a1a1aa',
            borderTop: '2px solid #27272a',
            paddingTop: '20px',
          }}
        >
          <span>Vagas de tecnologia para quem está migrando</span>
          <span>Leque de Vagas</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
