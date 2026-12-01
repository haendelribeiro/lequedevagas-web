'use client';

import { useId, useState } from 'react';
import Botao from '@/components/ui/Botao';

const LIMITE = 180;

export default function DescricaoDaVaga({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false);
  const idDoTexto = useId();
  const precisaRecolher = texto.length > LIMITE;
  const exibido = aberta || !precisaRecolher ? texto : `${texto.slice(0, LIMITE)}…`;

  return (
    <div className="space-y-3">
      <p id={idDoTexto} className="whitespace-pre-line text-sm leading-relaxed text-suave">
        {exibido}
      </p>

      {precisaRecolher && (
        <Botao
          variante="secundario"
          aria-expanded={aberta}
          aria-controls={idDoTexto}
          onClick={() => setAberta(!aberta)}
          className="group text-xs"
        >
          <span>{aberta ? 'ver menos' : 'ver mais'}</span>
          <span
            aria-hidden="true"
            className="text-xs motion-safe:transition-transform group-aria-expanded:rotate-180"
          >
            ▼
          </span>
        </Botao>
      )}
    </div>
  );
}
