import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Leque de Vagas',
    short_name: 'Leque Vagas',
    description:
      'Mural de vagas de tecnologia de entrada, filtradas por área, senioridade e acolhimento a iniciantes.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#5b21b6',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
