import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-16 text-center">
      <p className="m-0 text-5xl font-bold text-suave">404</p>
      <h1 className="m-0 text-2xl font-bold text-principal">
        Página ou vaga não encontrada
      </h1>
      <p className="m-0 max-w-md text-sm text-suave">
        O conteúdo pode ter sido removido ou o endereço informado está incorreto.
      </p>
      <Link
        href="/vagas"
        className="rounded-xl bg-acao px-5 py-2.5 text-sm font-semibold text-sobre-acao no-underline shadow-xs hover:opacity-90"
      >
        Voltar para o mural de vagas
      </Link>
    </div>
  );
}
