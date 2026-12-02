import type { ReactNode } from 'react';

type IconeProps = {
  tamanho?: number;
  className?: string;
};

function SvgBase({
  tamanho = 16,
  className = '',
  children,
}: IconeProps & { children: ReactNode }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

export function IconeMarca({ tamanho = 16, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <path d="M12 20V8" />
      <path d="M5 12c0-4 3-8 7-8s7 4 7 8" />
      <path d="M8.5 14c0-2.5 1.5-5 3.5-5s3.5 2.5 3.5 5" />
    </SvgBase>
  );
}

export function IconeBusca({ tamanho = 16, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </SvgBase>
  );
}

export function IconeLocal({ tamanho = 14, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <path d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </SvgBase>
  );
}

export function IconeArea({ tamanho = 14, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </SvgBase>
  );
}

export function IconeNivel({ tamanho = 14, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <path d="M6 20V14" />
      <path d="M12 20V10" />
      <path d="M18 20V5" />
    </SvgBase>
  );
}

export function IconeCalendario({ tamanho = 14, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </SvgBase>
  );
}

export function IconeEmpresa({ tamanho = 16, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
      <path d="M15 11h3a2 2 0 0 1 2 2v8" />
      <path d="M2 21h20" />
      <path d="M8 7h3M8 11h3M8 15h3" />
    </SvgBase>
  );
}

export function IconeMaleta({ tamanho = 16, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
    </SvgBase>
  );
}

export function IconeEstrela({
  preenchida = false,
  tamanho = 15,
  className = '',
}: IconeProps & { preenchida?: boolean }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill={preenchida ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function IconeCompartilhar({ tamanho = 14, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
    </SvgBase>
  );
}

export function IconeSeta({
  direcao = 'direita',
  tamanho = 14,
  className = '',
}: IconeProps & { direcao?: 'direita' | 'esquerda' | 'baixo' }) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      {direcao === 'baixo' ? (
        <path d="m6 9 6 6 6-6" />
      ) : direcao === 'esquerda' ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </SvgBase>
  );
}

export function IconeBrilho({ tamanho = 16, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />
    </SvgBase>
  );
}

export function IconeDownload({ tamanho = 14, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </SvgBase>
  );
}

export function IconeCopiar({ tamanho = 13, className = '' }: IconeProps) {
  return (
    <SvgBase tamanho={tamanho} className={className}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </SvgBase>
  );
}
