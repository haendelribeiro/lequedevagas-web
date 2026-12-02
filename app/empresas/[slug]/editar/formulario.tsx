'use client';

import { useActionState } from 'react';
import { salvarEmpresa } from '@/app/actions/empresas';
import BotaoDeEnviar from '@/components/BotaoDeEnviar';
import AreaDeTexto from '@/components/ui/AreaDeTexto';
import Campo from '@/components/ui/Campo';
import { ESTADO_INICIAL, type Empresa, type Estado } from '@/lib/tipos';

export default function FormularioEditarEmpresa({ empresa }: { empresa: Empresa }) {
  const acaoComSlug = salvarEmpresa.bind(null, empresa.slug);
  const [estado, acaoDoForm] = useActionState<Estado, FormData>(
    acaoComSlug,
    ESTADO_INICIAL,
  );

  const nome = estado.valores.nome ?? empresa.nome;
  const site = estado.valores.site ?? empresa.site;
  const sobre = estado.valores.sobre ?? empresa.sobre;

  return (
    <form action={acaoDoForm} noValidate className="space-y-5">
      {estado.mensagem && (
        <p
          role="status"
          className={`m-0 rounded-lg border p-3 text-sm ${
            estado.ok
              ? 'border-borda bg-sucesso-fundo text-sucesso'
              : 'border-erro bg-fundo text-erro'
          }`}
        >
          {estado.mensagem}
        </p>
      )}

      <Campo
        rotulo="Nome da empresa *"
        name="nome"
        type="text"
        defaultValue={nome}
        key={`nome-${nome}`}
        minimoCaracteres={2}
        maxLength={80}
        mostrarContador
        erro={estado.erros.nome}
        required
      />

      <Campo
        rotulo="Site oficial (https://) *"
        name="site"
        type="url"
        defaultValue={site}
        key={`site-${site}`}
        erro={estado.erros.site}
        required
      />

      <AreaDeTexto
        rotulo="Sobre a empresa * (20 a 600 caracteres)"
        name="sobre"
        rows={5}
        defaultValue={sobre}
        key={`sobre-${sobre}`}
        minimoCaracteres={20}
        maxLength={600}
        mostrarContador
        erro={estado.erros.sobre}
        required
      />

      <BotaoDeEnviar enviando="Salvando…">Salvar</BotaoDeEnviar>
    </form>
  );
}
