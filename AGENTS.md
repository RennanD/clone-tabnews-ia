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

## Convenções

- Rotas ficam em `app/`; cada rota é uma pasta com um `page.js`.
- Seguir as convenções modernas do Next.js App Router (Server Components por padrão; usar `"use client"` apenas quando necessário).
- Manter o código mínimo e direto; adicionar dependências e configuração só quando houver necessidade real.
- Consultar a documentação da versão instalada do Next.js/React antes de usar APIs específicas de versão.
- Rodar `pnpm lint` e `pnpm format` antes de finalizar alterações.
