import './globals.css';
import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import Link from 'next/link';
import { IconeMarca } from '@/components/Icones';
import MenuSessao from '@/components/MenuSessao';
import NavLink from '@/components/NavLink';
import SeletorDeTema from '@/components/SeletorDeTema';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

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
    <html lang="pt-BR" className={`${jakarta.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body className="min-h-screen bg-fundo text-principal antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-acao focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-sobre-acao focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>

        <header className="sticky top-0 z-40 border-b border-borda bg-fundo/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-2">
              <Link
                href="/"
                className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-principal no-underline"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-acao text-sobre-acao shadow-xs"
                >
                  <IconeMarca tamanho={16} />
                </span>
                <span>Leque de Vagas</span>
              </Link>

              <div className="sm:hidden">
                <SeletorDeTema modo="compacto" />
              </div>
            </div>

            <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
              <NavLink href="/vagas">Mural de vagas</NavLink>
              <NavLink href="/empresas">Empresas</NavLink>
              <MenuSessao />
              <div className="hidden sm:inline-flex">
                <SeletorDeTema modo="compacto" />
              </div>
            </nav>
          </div>
        </header>

        <main id="conteudo-principal" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none">
          {children}
        </main>

        <footer className="border-t border-borda bg-superficie py-6 text-sm text-suave">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
            <p className="text-center md:text-left">
              © 2026 Leque de Vagas · Projeto da disciplina Tecnologias para Frontend Avançado.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <SeletorDeTema modo="completo" />
              <div className="flex gap-4">
                <Link href="/termos" className="text-suave no-underline hover:text-principal hover:underline">
                  Termos de uso
                </Link>
                <Link href="/privacidade" className="text-suave no-underline hover:text-principal hover:underline">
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
