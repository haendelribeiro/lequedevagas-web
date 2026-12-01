export const metadata = {
  title: 'Política de Privacidade · Leque de Vagas',
};

export default function PrivacidadePage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
      <h1 className="m-0 border-b border-borda pb-3 text-2xl font-bold text-principal">
        Política de Privacidade
      </h1>
      <p className="text-sm leading-relaxed text-suave">
        Os dados cadastrados na plataforma são utilizados exclusivamente para identificar contas e registrar candidaturas nas vagas selecionadas pela pessoa candidata.
      </p>
      <p className="text-sm leading-relaxed text-suave">
        Você pode excluir suas candidaturas e apagar sua conta a qualquer momento diretamente no painel autenticado.
      </p>
    </article>
  );
}
