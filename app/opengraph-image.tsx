import { ImageResponse } from 'next/og';
import { buscarNumeros } from '@/lib/api';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  let total = 0;
  let iniciantes = 0;

  try {
    const numeros = await buscarNumeros();
    total = numeros.total;
    iniciantes = numeros.aceitamIniciante;
  } catch {
    total = 0;
    iniciantes = 0;
  }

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
          border: '16px solid #2e1065',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '30px', fontWeight: 'bold' }}>
          <span style={{ backgroundColor: '#5b21b6', color: '#ffffff', padding: '8px 18px', borderRadius: '12px' }}>
            Leque de Vagas
          </span>
          <span style={{ color: '#c4b5fd', fontSize: '22px' }}>
            Vagas tech de entrada
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '54px', fontWeight: 'bold', lineHeight: 1.15 }}>
            Oportunidades em tecnologia sem requisitos irreais
          </div>
          <div style={{ fontSize: '26px', color: '#a1a1aa' }}>
            Mural com filtros por área, senioridade e empresas acolhedoras para quem está migrando.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '22px',
            borderTop: '2px solid #27272a',
            paddingTop: '24px',
          }}
        >
          <div style={{ display: 'flex', gap: '16px' }}>
            {total > 0 && (
              <span style={{ backgroundColor: '#18181b', padding: '8px 18px', borderRadius: '10px', color: '#fafafa' }}>
                {total} vagas abertas
              </span>
            )}
            {iniciantes > 0 && (
              <span style={{ backgroundColor: '#14532d', padding: '8px 18px', borderRadius: '10px', color: '#bbf7d0' }}>
                {iniciantes} aceitam iniciantes
              </span>
            )}
          </div>
          <span style={{ color: '#c4b5fd' }}>lequedevagas-web.vercel.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
