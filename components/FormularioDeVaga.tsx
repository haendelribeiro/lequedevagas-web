'use client';

import { useActionState, useId } from 'react';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import AreaDeTexto from '@/components/ui/AreaDeTexto';
import Campo from '@/components/ui/Campo';
import Selecionar from '@/components/ui/Selecionar';
import { editarVaga, publicarVaga } from '@/app/actions/vagas';
import { AREAS, ESTADO_INICIAL, SENIORIDADES, type Estado, type Vaga } from '@/lib/tipos';

type Props = {
  modo: 'criar' | 'editar';
  vaga?: Vaga;
};

export default function FormularioDeVaga({ modo, vaga }: Props) {
  const acaoAlvo = modo === 'editar' && vaga ? editarVaga.bind(null, vaga.id) : publicarVaga;
  const [estado, acaoDoForm] = useActionState<Estado, FormData>(acaoAlvo, ESTADO_INICIAL);
  const checkboxId = useId();

  const titulo = estado.valores.titulo ?? vaga?.titulo ?? '';
  const area = estado.valores.area ?? vaga?.area ?? 'Front-end';
  const senioridade = estado.valores.senioridade ?? vaga?.senioridade ?? 'Júnior';
  const local = estado.valores.local ?? vaga?.local ?? '';
  const descricao = estado.valores.descricao ?? vaga?.descricao ?? '';
  const aceitaIniciante =
    Object.keys(estado.valores).length > 0
      ? estado.valores.aceitaIniciante === 'on'
      : (vaga?.aceitaIniciante ?? true);

  return (
    <form action={acaoDoForm} noValidate className="space-y-5">
      {!estado.ok && estado.mensagem && (
        <p role="alert" className="m-0 rounded-lg border border-erro bg-superficie p-3 text-sm text-erro">
          {estado.mensagem}
        </p>
      )}

      <Campo
        rotulo="Título da vaga *"
        name="titulo"
        type="text"
        defaultValue={titulo}
        key={`titulo-${titulo}`}
        placeholder="Ex: Pessoa Desenvolvedora Front-end Júnior"
        minimoCaracteres={5}
        maxLength={120}
        mostrarContador
        erro={estado.erros.titulo}
        required
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Selecionar
          rotulo="Área *"
          name="area"
          defaultValue={area}
          key={`area-${area}`}
          erro={estado.erros.area}
        >
          {AREAS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Selecionar>

        <Selecionar
          rotulo="Senioridade *"
          name="senioridade"
          defaultValue={senioridade}
          key={`senioridade-${senioridade}`}
          erro={estado.erros.senioridade}
        >
          {SENIORIDADES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Selecionar>

        <Campo
          rotulo="Localidade *"
          name="local"
          type="text"
          defaultValue={local}
          key={`local-${local}`}
          placeholder="Ex: Remoto ou João Pessoa - PB"
          minimoCaracteres={2}
          maxLength={60}
          mostrarContador
          erro={estado.erros.local}
          required
        />
      </div>

      <div className="flex items-center gap-2.5 pt-1">
        <input
          id={checkboxId}
          type="checkbox"
          name="aceitaIniciante"
          defaultChecked={aceitaIniciante}
          key={`iniciante-${String(aceitaIniciante)}`}
          className="h-4 w-4 accent-destaque"
        />
        <label htmlFor={checkboxId} className="cursor-pointer text-sm text-principal">
          Esta vaga aceita pessoas iniciantes ou em migração de carreira
        </label>
      </div>

      <AreaDeTexto
        rotulo="Descrição da vaga * (20 a 2000 caracteres)"
        name="descricao"
        rows={6}
        defaultValue={descricao}
        key={`descricao-${descricao}`}
        placeholder="Descreva responsabilidades, tecnologias utilizadas e como o time acolhe quem está começando…"
        minimoCaracteres={20}
        maxLength={2000}
        mostrarContador
        erro={estado.erros.descricao}
        required
      />

      <BotaoDeEnviar enviando={modo === 'editar' ? 'Salvando…' : 'Publicando…'}>
        {modo === 'editar' ? 'Salvar alterações' : 'Publicar vaga'}
      </BotaoDeEnviar>
    </form>
  );
}
