# Leque de Vagas · equipe lequedevagas-web

Um mural de vagas de entrada em tecnologia. Empresas publicam vagas; quem está
migrando de carreira filtra as que aceitam iniciante e se candidata ali mesmo.
Projeto do curso Introdução ao Next.js (NickDev, 2026.2).

- **No ar:** https://lequedevagas-web.vercel.app
- **Os dados:** a API do Leque de Vagas, no endereço da equipe `lequedevagas-web`
  (`https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/lequedevagas-web`).
  A documentação está em https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs

## A equipe

Projeto conduzido em dupla com responsabilidade compartilhada pelas 4 frentes definidas no contrato do curso:

| Pessoa | Frente | O que carrega |
| --- | --- | --- |
| Haendel Ribeiro | 1 · Vaga e 4 · Busca e números | publicar, editar, arquivar, desarquivar, apagar vaga; mural, filtros na URL via `searchParams`, números via `GET /numeros` |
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

Ele não vai para o Git; na Vercel, fica em `Settings → Environment Variables`.
O endereço da API não é segredo e fica diretamente em `lib/api.ts`, mantendo os mesmos endpoints entre desenvolvimento local e produção.

Para testar entrando diretamente no `/entrar`, use as contas de exemplo da API (senha `leque1234`):
- `ana@exemplo.com` (empresa **Aurora Tech**) e `bruno@exemplo.com` (empresa **Nuvem Rosa**) publicam e gerenciam vagas e perfis.
- `carla@exemplo.com` atua como **candidata**.
- Ou crie uma nova conta de candidata em `/cadastro`.

## O design do projeto

As cores moram em `app/globals.css`, dentro de `@theme`, com nome semântico ligado à função na interface (claro e escuro via `prefers-color-scheme: dark` e alternância manual Claro / Escuro / Sistema em `SeletorDeTema`). Nenhum componente HTML usa cor fixa à mão:

| token | para que serve | claro | escuro |
| --- | --- | --- | --- |
| `fundo` | o fundo da página | `#ffffff` | `#09090b` |
| `superficie` | cartão e bloco estrutural | `#f8fafc` | `#131317` |
| `superficie-hover` | realce ao passar o cursor sobre superfícies | `#f1f5f9` | `#1c1c22` |
| `campo` | interior elevado de inputs e selects | `#ffffff` | `#09090b` |
| `borda` | a borda que só separa | `#e2e8f0` | `#27272a` |
| `borda-campo` | a borda que precisa ser vista (contraste mínimo 3:1) | `#64748b` | `#71717a` |
| `principal` | texto e títulos primários | `#0f172a` | `#fafafa` |
| `suave` | texto secundário | `#475569` | `#a1a1aa` |
| `acao` | preenchimento sólido dos botões de ação primários | `#5b21b6` | `#6d28d9` |
| `sobre-acao` | texto de alto contraste sobre botões `acao` | `#ffffff` | `#ffffff` |
| `sucesso` | texto de destaque positivo ("aceita iniciante", "salvo") | `#166534` | `#bbf7d0` |
| `sucesso-fundo` | fundo do selo/aviso de sucesso | `#dcfce7` | `#14532d` |
| `erro` | erro de campo, botão perigo | `#be123c` | `#fda4af` |
| `erro-fundo` | fundo de alerta de erro | `#ffe4e6` | `#4c0519` |
| `aviso` | texto de atenção ("arquivada", limite de caracteres) | `#92400e` | `#fde68a` |
| `aviso-fundo` | fundo de selo/aviso de atenção | `#fef3c7` | `#451a03` |
| `destaque` | cor editorial de acento (links, barras, ícones, selos citados) | `#5b21b6` | `#c4b5fd` |
| `destaque-fundo` | fundo suave para elementos destacados | `#f5f3ff` | `#2e1065` |
| `sobre-destaque` | texto sobre fundo `destaque` | `#ffffff` | `#09090b` |
| `foco` | o anel de foco (`:focus-visible`) | `#6d28d9` | `#a78bfa` |

A tipografia utiliza **Plus Jakarta Sans** (`--font-sans`) e **JetBrains Mono** (`--font-mono`) carregadas via `next/font/google`, e a iconografia compartilha SVG inline uniforme em `components/Icones.tsx`.

## As regras de negócio

As regras de quem pode fazer o quê ficam centralizadas em `lib/permissoes.ts`. A interface usa essas funções para decidir o que exibir, e todas as Server Actions executam as mesmas funções novamente no servidor antes de chamar a API, pois a API não realiza autenticação por token:

- **Cadastro (`/cadastro`):** envia apenas `nome`, `email` e `senha` para `POST /pessoas`. O campo `papel` nunca é enviado nem lido do formulário, então toda conta criada nasce sempre como `candidata`.
- **Publicação de vaga (`/vagas/nova`):** só conta com `papel === "empresa"` publica, usando `empresaSlug` e `autorId` extraídos da sessão autenticada (nunca do formulário).
- **Edição, arquivamento e exclusão de vaga:** apenas a conta dona (`vaga.autorId === quem.id`) edita texto (`PUT /vagas/{id}`), arquiva/desarquiva (`PATCH /vagas/{id}`) ou apaga (`DELETE /vagas/{id}`). Vaga arquivada não aparece no mural nem nos números e bloqueia novas candidaturas.
- **Perfil da empresa (`/empresas/[slug]/editar`):** apenas quem representa a empresa (`quem.empresaSlug === slug`) edita nome, site e descrição, mantendo o `slug` fixo.
- **Candidatura e desistência:** apenas `candidata` envia candidatura, e `nome`, `email` e `pessoaId` vêm diretamente da sessão. Só a própria pessoa candidata desiste de sua candidatura (`candidatura.pessoaId === quem.id`).
- **Exclusão de conta:** `apagarConta` usa unicamente o `id` da sessão atual e respeita o bloqueio `409` da API quando uma conta de empresa ainda possui vagas publicadas.

## Decisões

1. **Cliente único da API no servidor (`lib/api.ts`) com `ler()` e `gravar()` + `updateTag()`.** Descartamos manter arquivos estáticos locais em `data/*.ts` e removemos o Prisma por completo após o feedback do Checkpoint 1, garantindo leitura em cache (`revalidate: 60` + `tags`), leitura sempre fresca da sessão em `buscarPessoa` (`cache: "no-store"`) e expiração imediata pós-mutação via `updateTag`.
2. **Auth.js v5 (`auth.ts` + `proxy.ts`) guardando apenas o `id` no token JWT.** Em vez de armazenar `papel` ou `empresaSlug` no cookie (o que deixaria permissões desatualizadas), o crachá guarda somente `sub` (`id`), e `usuarioAtual()` em `lib/sessao.ts` consulta `GET /pessoas/{id}` com `React.cache()` para conferir o papel atualizado em cada requisição.
3. **Rotas públicas estáticas (`○` / `●`) separadas da camada de sessão no cliente (`MenuSessao` e `VagaSessaoPainel`).** Evitamos chamar `cookies()` diretamente no `RootLayout` e nas páginas de detalhe estáticas para preservar o pré-render estático (`/`, `/empresas`, `/entrar`, `/cadastro`) e SSG (`/vagas/[id]`, `/empresas/[slug]`), mantendo a verificação de sessão via `/api/sessao` e reforçando 100% da segurança no `proxy.ts` e nas Server Actions.
4. **Acessibilidade orientada a atributos `aria-*` sem cores fixas.** Adotamos tokens `@theme` no Tailwind 4 CSS e componentes base (`Botao`, `Campo`, `AreaDeTexto`, `Selecionar`), utilizando `aria-pressed`, `aria-expanded`, `aria-selected`, `aria-invalid`, Skip Link (`#conteudo-principal`), breadcrumbs (`TrilhaDeNavegacao`), contadores ao vivo sincronizados com o Zod e auditoria automatizada de contraste WCAG em `tests/design-e-utilidades.test.ts`.
5. **Recursos de produtividade e SEO técnico usando apenas dados reais da API.** Adicionamos filtro por `empresa` e densidade (`porPagina`), barras proporcionais de `porArea` e `porSenioridade`, comparação honesta entre habilidades marcadas e texto real da vaga, exportação `.CSV` com proteção contra *formula injection*, imagens Open Graph (`/` e `/empresas/[slug]`), Schema.org `JobPosting` (JSON-LD) e headers de segurança em `next.config.ts`.

## O que quebrou no caminho

- **Vagas vindas de arquivo local no Checkpoint 1:** Na avaliação parcial, `data/*.ts` impedia testar revalidação HTTP real. Migramos todas as leituras e gravações para `lib/api.ts` conectado à API da disciplina e removemos `prisma` e `data/`.
- **Type narrowing em `podeCandidatar`:** Quando `podeCandidatar` retornava `quem is Quem`, o compilador TypeScript estreitava o ramo negativo de contas de empresa para `never` na página de detalhe da vaga. Ajustamos o predicado para `quem is Quem & { papel: "candidata" }`.
- **Erro do ESLint 9 (`react-hooks/set-state-in-effect`) nos favoritos:** Ler `localStorage` diretamente em `useEffect` gerava erro de renderização em cascata no plugin React 19 do ESLint. Substituímos pelo hook `useFavoritos` baseado em `useSyncExternalStore`.
- **Invalidação visual do menu ao sair da Home (`/`):** Como `signOut({ redirectTo: "/" })` não alterava o `pathname` quando acionado a partir da raiz, o cabeçalho client não recarregava a sessão. Passamos a limpar o estado local antes da action `sair()` e sincronizar na troca de rotas.

## O que ficou de fora

- **Busca externa de vagas de terceiros, envio de currículo em PDF e chat entre candidata e recrutamento:** ficaram fora de propósito conforme definido no escopo do projeto para manter o foco nos fluxos essenciais de entrada em tecnologia.
- **Cadastro público de novas empresas por formulário:** conforme especificação da API e das regras de negócio, `/cadastro` cria apenas contas de `candidata`.
