import database from "../../../../infra/database.js";

// A rota lê dados em tempo real do banco, então nunca deve ser prerenderizada
// nem cacheada: cada requisição reflete o estado atual.
export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await database.query("SHOW server_version;");
  const databaseVersion = versionResult.rows[0].server_version;

  const maxConnectionsResult = await database.query("SHOW max_connections;");
  const databaseMaxConnections = Number(
    maxConnectionsResult.rows[0].max_connections,
  );

  // Usamos current_database() em vez de uma variável de ambiente para o nome do
  // banco: assim funciona tanto com credenciais separadas quanto com uma
  // DATABASE_URL (preview/produção), sem depender de POSTGRES_DB estar definido.
  const openConnectionsResult = await database.query(
    "SELECT count(*)::int FROM pg_stat_activity WHERE datname = current_database();",
  );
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
