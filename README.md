# Leque de Vagas · equipe lequedevagas-web

Um mural de vagas de entrada em tecnologia. Empresas publicam vagas; quem está
migrando de carreira filtra as que aceitam iniciante e se candidata ali mesmo.
Projeto da disciplina Tecnologias para Frontend Avançado (Profa. Nicoly Almeida, 2026.2).

- **No ar:** https://lequedevagas-web.vercel.app
- **Os dados:** a API do Leque de Vagas, no endereço da equipe `lequedevagas-web`
  (`https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/lequedevagas-web`).
  Documentação: https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs

## A equipe

Projeto conduzido em dupla dividindo as 4 frentes definidas no contrato do curso:

| Pessoa | Frente | O que carrega |
| --- | --- | --- |
| Haendel Ribeiro | 1 · Vaga e 4 · Busca e números | publicar, editar, arquivar, desarquivar e apagar vaga; mural, filtros na URL via `searchParams` e números via `GET /numeros` |
| Artur Trajano | 2 · Empresa e 3 · Pessoa e candidatura | perfil e edição da empresa, painel de gestão; entrar, `/cadastro`, candidatura na vaga, desistir e apagar conta |

## Rodar na sua máquina

Precisa do Node 20 ou mais novo.

```bash
npm ci
cp .env.example .env.local   # e preencha o AUTH_SECRET
npm run dev
```

Gere o `AUTH_SECRET` com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

O `AUTH_SECRET` não vai para o Git; na Vercel fica configurado em `Settings → Environment Variables` (junto com `AUTH_TRUST_HOST=true`). O endereço da API não é segredo e fica direto em `lib/api.ts`.

Para testar sem criar conta, use as contas de exemplo da API (senha `leque1234`):
- `ana@exemplo.com` (**Aurora Tech**) e `bruno@exemplo.com` (**Nuvem Rosa**) publicam e gerenciam vagas e perfis.
- `carla@exemplo.com` entra como **candidata** (ou cadastre uma conta nova em `/cadastro`).

## O design do projeto

Todas as cores ficam centralizadas em `app/globals.css` dentro de `@theme`, usando nomes ligados ao papel de cada elemento na tela. A página alterna entre claro e escuro conforme o sistema operacional (`prefers-color-scheme: dark`) e também pelo seletor Claro / Escuro / Sistema (`data-tema`). Nenhum componente `.tsx` usa cor fixa no código:

| token | para que serve | claro | escuro |
| --- | --- | --- | --- |
| `fundo` | fundo geral da página | `#ffffff` | `#09090b` |
| `superficie` | cartões e blocos | `#f8fafc` | `#131317` |
| `superficie-hover` | realce ao passar o mouse em itens | `#f1f5f9` | `#1c1c22` |
| `campo` | fundo de inputs e selects | `#ffffff` | `#09090b` |
| `borda` | linha divisória discreta | `#e2e8f0` | `#27272a` |
| `borda-campo` | borda de botões e campos (mínimo 3:1) | `#64748b` | `#71717a` |
| `principal` | texto e títulos principais | `#0f172a` | `#fafafa` |
| `suave` | legendas e texto de apoio | `#475569` | `#a1a1aa` |
| `acao` | preenchimento dos botões principais | `#5b21b6` | `#6d28d9` |
| `sobre-acao` | texto sobre os botões `acao` | `#ffffff` | `#ffffff` |
| `sucesso` | texto de acerto e selo "aceita iniciante" | `#166534` | `#bbf7d0` |
| `sucesso-fundo` | fundo do aviso de sucesso | `#dcfce7` | `#14532d` |
| `erro` | erro de validação e ações destrutivas | `#be123c` | `#fda4af` |
| `erro-fundo` | fundo do alerta de erro | `#ffe4e6` | `#4c0519` |
| `aviso` | selo de vaga arquivada e limites | `#92400e` | `#fde68a` |
| `aviso-fundo` | fundo do selo de atenção | `#fef3c7` | `#451a03` |
| `destaque` | links, barras de números e marcações | `#5b21b6` | `#c4b5fd` |
| `destaque-fundo` | fundo suave para itens destacados | `#f5f3ff` | `#2e1065` |
| `sobre-destaque` | texto sobre fundo `destaque` | `#ffffff` | `#09090b` |
| `foco` | anel de foco ao navegar por teclado | `#6d28d9` | `#a78bfa` |

As fontes usadas são `Plus Jakarta Sans` e `JetBrains Mono` (`next/font/google`), com ícones SVG compartilhados em `components/Icones.tsx`.

## As regras de negócio

As permissões moram em `lib/permissoes.ts`. A interface consulta essas funções para esconder ou mostrar botões, e **todas as Server Actions rodam as mesmas checagens no servidor** antes de gravar qualquer coisa na API — assim ninguém consegue editar ou apagar dados trocando `id` ou campos pelo DevTools:

- **Cadastro (`/cadastro`):** envia apenas `nome`, `email` e `senha` para `POST /pessoas`. Como `papel` nunca é lido do formulário, toda conta criada no site nasce como `candidata`.
- **Publicar vaga (`/vagas/nova`):** só quem tem `papel === "empresa"` passa; `empresaSlug` e `autorId` vêm da sessão no servidor, nunca do HTML enviado pelo navegador.
- **Editar, arquivar, desarquivar e apagar vaga:** só a conta autora (`vaga.autorId === quem.id`) altera ou exclui. Vaga arquivada sai do mural público e bloqueia candidaturas novas.
- **Editar empresa (`/empresas/[slug]/editar`):** só quem pertence àquela empresa (`quem.empresaSlug === slug`) edita nome, site e descrição; o `slug` não muda.
- **Candidatura e desistência:** só `candidata` envia candidatura (`nome`, `email` e `pessoaId` vêm da sessão), e só a autora da candidatura desiste (`candidatura.pessoaId === quem.id`).
- **Apagar conta:** usa apenas o `id` da sessão atual e respeita o bloqueio da API caso uma conta de empresa ainda tenha vagas cadastradas.

## Decisões que tomamos no projeto

- **Migração dos dados locais para `lib/api.ts`:** no Checkpoint 1 as vagas e empresas ainda vinham de arquivos estáticos em `data/*.ts`. Na entrega final removemos os dados locais e o Prisma para centralizar leituras e gravações na API da disciplina, usando `fetch` com `revalidate: 60`, tags (`"vagas"`, `"empresas"`, `"candidaturas"`) e `updateTag()` após cada mutação no servidor.
- **Sessão mínima com `id` no cookie (`auth.ts`):** em vez de guardar `papel` ou `empresaSlug` dentro do JWT (o que deixaria a sessão desatualizada caso algo mudasse no cadastro), salvamos apenas o `sub` (`id`). Assim, o helper `usuarioAtual()` consulta `GET /pessoas/{id}` (`cache: "no-store"` com `React.cache()`) e valida o perfil real a cada requisição.
- **Páginas públicas estáticas e contexto do usuário no cliente:** evitamos ler `cookies()` no `RootLayout` para não forçar renderização dinâmica em todo o site. O cabeçalho e o painel lateral da vaga consultam `/api/sessao` e `/api/vagas/[id]/contexto` no navegador, mantendo `/` e `/empresas` estáticos e `/vagas/[id]` e `/empresas/[slug]` em SSG, enquanto `proxy.ts` e as Server Actions protegem rotas e mutações.
- **Painéis por perfil e página da empresa integrada ao mural:** no `/painel`, separamos o fluxo de quem publica (gestão de vagas ativas/arquivadas, leitura e exportação `.CSV` das candidaturas recebidas) e o de quem se candidata (resumo com total de candidaturas enviadas, quantas seguem em vagas abertas, atalho direto para vagas que aceitam iniciante e desistência). Na página da empresa, `AbasDaEmpresa` organiza a apresentação e as vagas abertas com link direto para o mural filtrado.
- **Filtros na URL via `searchParams` e tokens sem cores fixas:** busca, área, senioridade, empresa, iniciante e paginação vivem na URL para facilitar o compartilhamento, e toda a interface usa tokens semânticos em `app/globals.css` validados por teste de contraste WCAG. Mantivemos `app/vagas/loading.tsx` pelo feedback visual de carregamento, sabendo que o streaming do Next.js faz rotas inexistentes como `/vagas/999` responderem `200` antes de renderizar o `not-found.tsx`.

## O que quebrou no caminho

- **Dados locais no Checkpoint 1:** na primeira correção ficou claro que ler de `data/*.ts` não atendia ao requisito de fonte externa com revalidação. Reescrevemos o acesso a dados em `lib/api.ts` consumindo os endpoints oficiais da disciplina.
- **Erro do ESLint com `localStorage` no React 19:** ao carregar tema e vagas salvas dentro de `useEffect` com `setState`, o linter acusou `react-hooks/set-state-in-effect`. Resolvemos trocando para `useSyncExternalStore`, evitando renderizações em cascata e problemas de hidratação.
- **Cabeçalho desatualizado após sair na Home:** clicar em "Sair" estando em `/` mantinha o mesmo `pathname`, e o menu do cliente continuava exibindo a conta anterior até recarregar a página. Corrigimos disparando um evento local no navegador para zerar o cabeçalho imediatamente junto do logout.
- **Espaçamento colado em `/vagas/[id]` e quebra de linha nos filtros:** margens globais no `globals.css` para `h2` e `p` obrigavam a usar `m-0` nos componentes, anulando o `space-y-*` do Tailwind 4 e colando textos aos botões, além de quebrar o select *"Todas as senioridades"* em duas linhas. Tiramos as margens globais de `@layer base`, ajustamos os blocos para `flex-col gap-*` e padronizamos a altura (`h-10`) nos filtros.

## O que ficou de fora

- **Envio de currículo em PDF, chat e vagas externas:** não existem endpoints para anexos ou mensagens na API da disciplina e fugiriam do foco do mural de vagas de entrada.
- **Etapas de processo seletivo ("em triagem", "entrevista", "aprovada"):** como a API registra apenas a candidatura vinculada à vaga e suas habilidades, optamos por não simular estados fictícios nos painéis.
- **Criação de conta de empresa pelo `/cadastro`:** pela regra de negócio da API e do projeto, o formulário público `/cadastro` cria apenas contas `candidata`; contas de empresa usam os acessos de exemplo (`ana@exemplo.com` e `bruno@exemplo.com`).
