export const metadata = {
  title: 'Termos de Uso · Leque de Vagas',
};

export default function TermosPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
      <h1 className="m-0 border-b border-borda pb-3 text-2xl font-bold text-principal">
        Termos de Uso
      </h1>
      <p className="text-sm leading-relaxed text-suave">
        O Leque de Vagas conecta pessoas em início ou transição de carreira a empresas parceiras de tecnologia.
      </p>
      <p className="text-sm leading-relaxed text-suave">
        As informações das vagas publicadas são de responsabilidade exclusiva das empresas anunciantes, devendo respeitar critérios reais para posições de entrada.
      </p>
    </article>
  );
}
