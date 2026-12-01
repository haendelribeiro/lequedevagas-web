import FormularioEntrar from '@/app/entrar/FormularioEntrar';

export const metadata = {
  title: 'Entrar · Leque de Vagas',
};

export default function EntrarPage() {
  return (
    <div className="mx-auto max-w-md py-6">
      <div className="space-y-6 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
        <div className="text-center">
          <h1 className="m-0 text-2xl font-bold text-principal">Entrar</h1>
          <p className="m-0 mt-1 text-sm text-suave">
            Acesse sua conta de candidata ou de empresa parceira.
          </p>
        </div>

        <FormularioEntrar />
      </div>
    </div>
  );
}
