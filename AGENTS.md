# AGENTS.md

## Projeto

Clone do [TabNews](https://www.tabnews.com.br/) com apoio de IA. Aplicação web construída com Next.js (App Router) e React.

## Stack

- **Next.js** com **App Router** (diretório `app/`).
- **React**.
- **JavaScript** (sem TypeScript). Arquivos de página/layout usam extensão `.js`.

## Estrutura

```
app/
  layout.js   # Root layout — obrigatório, define <html> e <body>
  page.js     # Rota "/"
package.json  # Dependências e scripts
```

Novas rotas são criadas como pastas dentro de `app/` contendo um `page.js`.

## Comandos

- `npm install` — instala dependências.
- `npm run dev` — servidor de desenvolvimento em `http://localhost:3000`.
- `npm run build` — build de produção.
- `npm run start` — serve o build de produção.

## Convenções

- Seguir as convenções modernas do Next.js App Router (Server Components por padrão; usar `"use client"` apenas quando necessário).
- Manter o código mínimo e direto; adicionar dependências e configuração só quando houver necessidade real.
- Consultar a documentação atual da versão instalada do Next.js/React antes de usar APIs específicas de versão.
