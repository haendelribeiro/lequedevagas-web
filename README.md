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

- **Tiramos `data/*.ts` e Prisma e centralizamos tudo em `lib/api.ts`:** no Checkpoint 1 as vagas ainda vinham de arquivo local. Para a etapa final removemos o Prisma e passamos todas as leituras e gravações para a API da disciplina usando `fetch` com `revalidate: 60` + tags (`"vagas"`, `"empresas"`, `"candidaturas"`) e `updateTag()` depois de cada mutação.
- **Guardamos só o `id` no cookie de sessão (`auth.ts`):** se salvássemos `papel` ou `empresaSlug` dentro do JWT, qualquer alteração de cadastro ficaria velha até o cookie expirar. Salvando só o `sub` (`id`), o helper `usuarioAtual()` consulta `GET /pessoas/{id}` (`cache: "no-store"` com `React.cache()`) e confere o papel real a cada requisição.
- **Mantivemos Home, mural, empresas e detalhe sem ler `cookies()` no layout:** se o `RootLayout` lesse cookies direto no servidor, todas as páginas públicas virariam dinâmicas. Deixamos o cabeçalho e o painel lateral da vaga consultando `/api/sessao` e `/api/vagas/[id]/contexto` no navegador, mantendo `/` e `/empresas` estáticos e `/vagas/[id]` e `/empresas/[slug]` em SSG, enquanto `proxy.ts` e as Server Actions protegem as rotas fechadas.
- **Mantivemos o `app/vagas/loading.tsx` sabendo do comportamento do Next.js com streaming:** em rotas desconhecidas como `/vagas/999`, a presença do `loading.tsx` faz o Next.js responder HTTP `200` em streaming antes de renderizar o `not-found.tsx` visualmente. Preferimos manter assim porque o esqueleto de carregamento no `/vagas` faz parte da experiência da página.
- **Filtros na URL via `searchParams` e extras sem inventar dados:** os filtros de busca, área, senioridade, empresa, iniciante e paginação vivem todos na URL para poder copiar e mandar o link. Também incluímos recursos extras opcionais que só usam campos reais da API (vagas salvas no `localStorage`, alternância Claro/Escuro, exportação `.CSV` das candidaturas no painel da empresa e verificação automática de contraste WCAG nos testes).

## O que quebrou no caminho

- **Dados locais no Checkpoint 1:** na primeira correção a professora apontou que o mural ainda lia de `data/*.ts` em vez de buscar de fonte externa com revalidação. Migramos tudo para `lib/api.ts` batendo na API oficial.
- **Regra do ESLint com `localStorage` no React 19:** ao ler favoritos e tema dentro de `useEffect` + `setState`, o ESLint acusou erro de renderização em cascata (`react-hooks/set-state-in-effect`). Trocamos por `useSyncExternalStore`, que lê o `localStorage` fora do ciclo de efeito sem quebrar a hidratação.
- **Cabeçalho desatualizado ao sair na Home:** quando clicávamos em "Sair" já estando em `/`, o `signOut({ redirectTo: "/" })` mantinha o mesmo `pathname` e o menu do cliente continuava exibindo o usuário anterior até recarregar a página. Resolvemos disparando um evento local para zerar o cabeçalho imediatamente junto da troca de rota.
- **Espaçamento colado nos botões de `/vagas/[id]` e select quebrando em duas linhas:** tínhamos margens globais no `globals.css` para `h2` e `p` que obrigavam a usar `m-0` nos componentes — no Tailwind 4 esse `m-0` anulava a margem do `space-y-*` e colava o texto nos botões. Além disso, o select *"Todas as senioridades"* quebrava em duas linhas na barra de filtros. Tiramos as margens globais de `@layer base`, trocamos os blocos por `flex-col gap-*` e ajustamos o grid dos filtros para altura fixa (`h-10`).

## O que ficou de fora

- **Vagas externas, envio de currículo em PDF e chat entre candidata e empresa:** não fazem parte da API da disciplina e fugiriam do foco do mural de vagas de entrada.
- **Etapas de processo seletivo ("em entrevista", "aprovada", etc.):** a API não guarda status de candidatura, então não criamos estados fictícios no painel.
- **Cadastro de novas empresas pelo `/cadastro`:** pela regra do projeto e da API, `/cadastro` cria apenas contas de `candidata`; empresas usam as contas de exemplo (`ana@exemplo.com` e `bruno@exemplo.com`).
