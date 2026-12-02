import { ImageResponse } from 'next/og';
import { buscarEmpresa } from '@/lib/api';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);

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
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '28px', fontWeight: 'bold' }}>
          <span>Leque de Vagas</span>
          <span style={{ color: '#c4b5fd', fontSize: '22px' }}>Perfil de empresa</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '56px', fontWeight: 'bold', lineHeight: 1.15 }}>
            {empresa?.nome || 'Empresa parceira'}
          </div>
          <div style={{ fontSize: '26px', color: '#a1a1aa', lineHeight: 1.4 }}>
            {(empresa?.sobre || 'Conheça a história e as oportunidades abertas nesta organização.').slice(0, 170)}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '20px',
            color: '#c4b5fd',
            borderTop: '2px solid #27272a',
            paddingTop: '20px',
          }}
        >
          <span>{empresa?.site || 'lequedevagas-web.vercel.app'}</span>
          <span>Mural de vagas de entrada</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
