import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import MenuSessao from '@/components/MenuSessao';
import NavLink from '@/components/NavLink';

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
    <html lang="pt-BR">
      <body className="min-h-screen bg-fundo text-principal antialiased">
        <header className="sticky top-0 z-40 border-b border-borda bg-fundo/95 backdrop-blur-xs">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold tracking-tight text-principal no-underline"
            >
              <span aria-hidden="true">💼</span>
              <span>Leque de Vagas</span>
            </Link>

            <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-2 sm:gap-3">
              <NavLink href="/vagas">Mural de vagas</NavLink>
              <NavLink href="/empresas">Empresas</NavLink>
              <MenuSessao />
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-borda bg-superficie py-6 text-sm text-suave">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
            <p className="m-0 text-center sm:text-left">
              © 2026 Leque de Vagas · Projeto da disciplina Tecnologias para Frontend Avançado.
            </p>
            <div className="flex gap-4">
              <Link href="/termos" className="text-suave hover:text-principal">
                Termos de uso
              </Link>
              <Link href="/privacidade" className="text-suave hover:text-principal">
                Privacidade
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
