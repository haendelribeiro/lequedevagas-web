'use client';

import { useId, useState } from 'react';
import { IconeSeta } from '@/components/Icones';
import Botao from '@/components/ui/Botao';

const LIMITE = 320;
const SOBRA_MINIMA = 60;

function resumirPorPalavra(texto: string, limite: number): string {
  if (texto.length <= limite) return texto;
  const trecho = texto.slice(0, limite);
  const ultimoEspaco = trecho.lastIndexOf(' ');
  const corte =
    ultimoEspaco > Math.floor(limite * 0.6) ? trecho.slice(0, ultimoEspaco) : trecho;
  return `${corte.trimEnd()}…`;
}

export default function DescricaoDaVaga({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false);
  const idDoTexto = useId();
  const precisaRecolher = texto.length > LIMITE + SOBRA_MINIMA;
  const exibido = aberta || !precisaRecolher ? texto : resumirPorPalavra(texto, LIMITE);

  return (
    <div className="flex flex-col gap-3">
      <p id={idDoTexto} className="whitespace-pre-line text-sm leading-relaxed text-suave">
        {exibido}
      </p>

      {precisaRecolher && (
        <div>
          <Botao
            variante="sutil"
            aria-expanded={aberta}
            aria-controls={idDoTexto}
            onClick={() => setAberta(!aberta)}
            className="group text-xs"
          >
            <span>{aberta ? 'Ver menos' : 'Ver descrição completa'}</span>
            <IconeSeta
              direcao="baixo"
              tamanho={14}
              className="motion-safe:transition-transform group-aria-expanded:rotate-180"
            />
          </Botao>
        </div>
      )}
    </div>
  );
}
