import { Client } from "pg";
import { config } from "dotenv";

// Em `next dev` o Next já carrega o .env.development automaticamente, mas os
// testes e2e sobem o servidor com `next start` (modo produção), que não o
// carrega. Garantimos as credenciais aqui sem sobrescrever variáveis já
// definidas (ex.: produção). Se o arquivo não existir, o dotenv apenas ignora.
config({ path: ".env.development" });

// Monta a configuração de conexão. Em preview/produção (ex.: Vercel + Neon)
// uma única DATABASE_URL já traz host, porta, usuário, senha e banco; quando
// ela existe, preferimos ela às credenciais separadas usadas no ambiente local.
function getClientConfiguration() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: normalizeConnectionString(process.env.DATABASE_URL),
      ssl: getSSLConfiguration(),
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ssl: getSSLConfiguration(),
  };
}

// As URLs do Neon vêm com `?sslmode=require`. Segundo a doc do `pg`, qualquer
// `sslmode` na connection string substitui o objeto `ssl` passado na config
// (voltando a `rejectUnauthorized: true`). Removemos o parâmetro para que a
// nossa configuração de SSL abaixo seja a que vale. Se a URL for inválida,
// devolvemos ela como está e deixamos o pg reportar o erro.
function normalizeConnectionString(connectionString) {
  try {
    const url = new URL(connectionString);
    url.searchParams.delete("sslmode");
    return url.toString();
  } catch {
    return connectionString;
  }
}

// Bancos gerenciados (ex.: Neon) exigem SSL; o Postgres local em Docker não
// oferece. Se um certificado da autoridade for informado via POSTGRES_CA,
// usamos ele (verificação completa da cadeia). Caso contrário, com DATABASE_URL
// habilitamos SSL sem validar a cadeia (`rejectUnauthorized: false`): provedores
// como o Neon costumam apresentar um certificado que a cadeia padrão do Node não
// valida, o que faria a conexão falhar (`self-signed certificate in certificate
// chain`). A conexão continua criptografada.
function getSSLConfiguration() {
  if (process.env.POSTGRES_CA) {
    return { ca: process.env.POSTGRES_CA };
  }

  return process.env.DATABASE_URL ? { rejectUnauthorized: false } : false;
}

// Executa uma única query e encerra a conexão. Simples e suficiente para o
// escopo atual; abrir um client por requisição evita conexões ociosas.
async function query(queryObject) {
  const client = new Client(getClientConfiguration());

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
