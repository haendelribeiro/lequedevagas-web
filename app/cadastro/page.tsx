import FormularioCadastro from '@/app/cadastro/FormularioCadastro';

export const metadata = {
  title: 'Criar conta · Leque de Vagas',
};

export default function CadastroPage() {
  return (
    <div className="mx-auto max-w-md py-6">
      <div className="space-y-6 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
        <div className="text-center">
          <h1 className="m-0 text-2xl font-bold text-principal">Criar conta</h1>
          <p className="m-0 mt-1 text-sm text-suave">
            Cadastre-se como pessoa candidata para se inscrever nas vagas abertas.
          </p>
        </div>

        <FormularioCadastro />
      </div>
    </div>
  );
}
