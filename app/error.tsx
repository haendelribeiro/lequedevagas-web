'use client';

import { useEffect } from 'react';
import Botao from '@/components/ui/Botao';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-16 text-center">
      <h1 className="m-0 text-2xl font-bold text-principal">
        Não foi possível carregar esta página agora
      </h1>
      <p className="m-0 max-w-md text-sm text-suave">
        O serviço de dados respondeu com erro temporário. Tente novamente em instantes.
      </p>
      <Botao onClick={() => reset()}>Tentar novamente</Botao>
    </div>
  );
}
