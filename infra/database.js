import { Client } from "pg";
import { config } from "dotenv";

// Em `next dev` o Next já carrega o .env.development automaticamente, mas os
// testes e2e sobem o servidor com `next start` (modo produção), que não o
// carrega. Garantimos as credenciais aqui sem sobrescrever variáveis já
// definidas (ex.: produção). Se o arquivo não existir, o dotenv apenas ignora.
config({ path: ".env.development" });

// Executa uma única query e encerra a conexão. Simples e suficiente para o
// escopo atual; abrir um client por requisição evita conexões ociosas.
async function query(queryObject) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
