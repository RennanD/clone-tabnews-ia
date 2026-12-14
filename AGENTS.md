# AGENTS.md

## Projeto

Clone do [TabNews](https://www.tabnews.com.br/) com apoio de IA. Aplicação web construída com Next.js (App Router) e React, em JavaScript (sem TypeScript).

## Comandos

Este projeto usa **pnpm** (o `preinstall` bloqueia outros gerenciadores).

- `pnpm install` — instala dependências.
- `pnpm dev` — servidor de desenvolvimento em `http://localhost:3000`.
- `pnpm build` — build de produção.
- `pnpm start` — serve o build de produção.
- `pnpm lint` — roda o ESLint.
- `pnpm format` — formata os arquivos com o Prettier.
- `pnpm format:check` — verifica a formatação sem alterar arquivos.
- `pnpm services:up` — sobe o PostgreSQL local em Docker (`infra/compose.yaml`).
- `pnpm services:stop` / `pnpm services:down` — para / remove o container do banco.

## Banco de dados local

- PostgreSQL roda em Docker (`infra/compose.yaml`), com credenciais em `.env.development`.
- Em `next dev` o Next carrega o `.env.development` automaticamente; os testes e2e
  sobem o servidor com `next start`, então as credenciais são carregadas em
  `infra/database.js` via `dotenv`. Antes de rodar os testes, suba o banco com
  `pnpm services:up`.

## Convenções

- Rotas ficam em `app/`; cada rota é uma pasta com um `page.js`.
- Seguir as convenções modernas do Next.js App Router (Server Components por padrão; usar `"use client"` apenas quando necessário).
- Manter o código mínimo e direto; adicionar dependências e configuração só quando houver necessidade real.
- Consultar a documentação da versão instalada do Next.js/React antes de usar APIs específicas de versão.
- Rodar `pnpm lint` e `pnpm format` antes de finalizar alterações.

### Testes

- **Todo endpoint deve ter um teste e2e que acessa o servidor e o banco de
  verdade** — sem mocks. Os testes ficam em `tests/`, sobem o build de produção
  (`next start`, via `tests/global-setup.js`) e fazem requisições HTTP reais
  (`fetch`) contra a aplicação, que por sua vez consulta o PostgreSQL em Docker.
  Rode-os com `pnpm test` (requer `pnpm services:up` antes).
