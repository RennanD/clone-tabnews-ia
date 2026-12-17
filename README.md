# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br/) construído com apoio de IA. Aplicação web em **Next.js (App Router)** e **React**, escrita em JavaScript (sem TypeScript), com **PostgreSQL** como banco de dados.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) + [React](https://react.dev/) 19
- [PostgreSQL](https://www.postgresql.org/) via [`pg`](https://node-postgres.com/)
- [pnpm](https://pnpm.io/) como gerenciador de pacotes (o `preinstall` bloqueia outros)
- [Docker](https://www.docker.com/) para o banco local
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) (via Husky + lint-staged)
- [Vitest](https://vitest.dev/) para os testes de integração

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão compatível com Next.js 16)
- [pnpm](https://pnpm.io/) >= 11
- [Docker](https://www.docker.com/) (para subir o PostgreSQL local)

## Como rodar

```bash
# 1. Instale as dependências
pnpm install

# 2. Suba o PostgreSQL local (Docker)
pnpm services:up

# 3. Inicie o servidor de desenvolvimento
pnpm dev
```

A aplicação fica disponível em http://localhost:3000.

Para parar ou remover o banco:

```bash
pnpm services:stop   # para o container
pnpm services:down   # remove o container
```

## Banco de dados

- O PostgreSQL local roda em Docker, definido em [`infra/compose.yaml`](infra/compose.yaml), com as credenciais em `.env.development`.
- Em `next dev` o Next carrega o `.env.development` automaticamente. Os testes e2e sobem o servidor com `next start`, então as credenciais são carregadas em [`infra/database.js`](infra/database.js) via `dotenv`.
- A conexão ([`infra/database.js`](infra/database.js)) aceita duas formas de configuração:
  - **`DATABASE_URL`** — quando presente (ex.: Vercel + [Neon](https://neon.tech/) em preview/produção), é preferida às credenciais separadas. Nesse caso o SSL é habilitado automaticamente.
  - **Credenciais separadas** — `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` (usadas no ambiente local, sem SSL).
- SSL: com `DATABASE_URL` a conexão é criptografada. Para validação completa da cadeia de certificados, informe o certificado da autoridade em `POSTGRES_CA`.

### Variáveis de ambiente

| Variável            | Descrição                                                |
| ------------------- | -------------------------------------------------------- |
| `DATABASE_URL`      | URL de conexão completa (preferida quando presente).     |
| `POSTGRES_HOST`     | Host do banco (ambiente local).                          |
| `POSTGRES_PORT`     | Porta do banco (ambiente local).                         |
| `POSTGRES_USER`     | Usuário do banco (ambiente local).                       |
| `POSTGRES_PASSWORD` | Senha do banco (ambiente local).                         |
| `POSTGRES_DB`       | Nome do banco (ambiente local).                          |
| `POSTGRES_CA`       | Certificado da autoridade para validar o SSL (opcional). |

## Scripts

| Script               | Descrição                                             |
| -------------------- | ----------------------------------------------------- |
| `pnpm dev`           | Servidor de desenvolvimento em http://localhost:3000. |
| `pnpm build`         | Build de produção.                                    |
| `pnpm start`         | Serve o build de produção.                            |
| `pnpm test`          | Roda o build e os testes de integração (Vitest).      |
| `pnpm lint`          | Roda o ESLint.                                        |
| `pnpm format`        | Formata os arquivos com o Prettier.                   |
| `pnpm format:check`  | Verifica a formatação sem alterar arquivos.           |
| `pnpm services:up`   | Sobe o PostgreSQL local em Docker.                    |
| `pnpm services:stop` | Para o container do banco.                            |
| `pnpm services:down` | Remove o container do banco.                          |

## API

### `GET /api/v1/status`

Retorna o estado atual da aplicação e das suas dependências (lê o banco em tempo real).

```json
{
  "updated_at": "2026-12-17T12:00:00.000Z",
  "dependencies": {
    "database": {
      "version": "16.0",
      "max_connections": 100,
      "open_connections": 1
    }
  }
}
```

## Testes

Todo endpoint tem um teste de integração que acessa o servidor e o banco de verdade (sem mocks). Os testes ficam em `tests/`, sobem o build de produção (`next start`) e fazem requisições HTTP reais contra a aplicação.

```bash
pnpm services:up   # suba o banco antes
pnpm test
```

## Convenções

- Rotas ficam em `app/`; cada rota é uma pasta com um `page.js` (ou `route.js` para API).
- Server Components por padrão; use `"use client"` apenas quando necessário.
- Rode `pnpm lint` e `pnpm format` antes de finalizar alterações.

Mais detalhes em [`AGENTS.md`](AGENTS.md).
