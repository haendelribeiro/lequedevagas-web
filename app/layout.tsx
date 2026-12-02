import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import MenuSessao from '@/components/MenuSessao';
import NavLink from '@/components/NavLink';
import SeletorDeTema from '@/components/SeletorDeTema';

const SCRIPT_TEMA = `try{var t=localStorage.getItem('leque_tema');if(t==='claro'||t==='escuro'){document.documentElement.setAttribute('data-tema',t);}}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lequedevagas-web.vercel.app'),
  title: 'Leque de Vagas — Vagas de tech para quem está migrando',
  description:
    'Mural de vagas de tecnologia de entrada, filtradas por área, senioridade e acolhimento a iniciantes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body className="min-h-screen bg-fundo text-principal antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-destaque focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-sobre-destaque focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>

        <header className="sticky top-0 z-40 border-b border-borda bg-fundo/95 backdrop-blur-xs">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold tracking-tight text-principal no-underline"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-destaque text-sobre-destaque"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 20V8" />
                  <path d="M5 12c0-4 3-8 7-8s7 4 7 8" />
                  <path d="M8.5 14c0-2.5 1.5-5 3.5-5s3.5 2.5 3.5 5" />
                </svg>
              </span>
              <span>Leque de Vagas</span>
            </Link>

            <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-1.5 sm:gap-3">
              <NavLink href="/vagas">Mural de vagas</NavLink>
              <NavLink href="/empresas">Empresas</NavLink>
              <MenuSessao />
              <SeletorDeTema modo="compacto" />
            </nav>
          </div>
        </header>

        <main id="conteudo-principal" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none">
          {children}
        </main>

        <footer className="border-t border-borda bg-superficie py-6 text-sm text-suave">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
            <p className="m-0 text-center md:text-left">
              © 2026 Leque de Vagas · Projeto da disciplina Tecnologias para Frontend Avançado.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <SeletorDeTema modo="completo" />
              <div className="flex gap-4">
                <Link href="/termos" className="text-suave hover:text-principal">
                  Termos de uso
                </Link>
                <Link href="/privacidade" className="text-suave hover:text-principal">
                  Privacidade
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
