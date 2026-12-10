import database from "../../../../infra/database.js";

// A rota lê dados em tempo real do banco, então nunca deve ser prerenderizada
// nem cacheada: cada requisição reflete o estado atual.
export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await database.query("SHOW server_version;");
  // BUG PROPOSITAL: ignora a versão real e devolve uma errada de propósito,
  // para validar que o CI pega o erro.
  const databaseVersion = versionResult.rows[0].server_version + "-errado";

  const maxConnectionsResult = await database.query("SHOW max_connections;");
  const databaseMaxConnections = Number(
    maxConnectionsResult.rows[0].max_connections,
  );

  const databaseName = process.env.POSTGRES_DB;
  const openConnectionsResult = await database.query({
    text: "SELECT count(*)::int FROM pg_stat_activity WHERE datname = $1;",
    values: [databaseName],
  });
  const databaseOpenConnections = openConnectionsResult.rows[0].count;

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: databaseVersion,
        max_connections: databaseMaxConnections,
        open_connections: databaseOpenConnections,
      },
    },
  });
}
