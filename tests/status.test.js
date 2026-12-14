import { describe, it, expect } from "vitest";

const BASE_URL = "http://localhost:3042";

describe("GET /api/v1/status", () => {
  it("retorna 200 com data/hora e dados reais do banco", async () => {
    const res = await fetch(BASE_URL + "/api/v1/status");
    expect(res.status).toBe(200);

    const body = await res.json();

    // Data e hora atuais: precisa ser um ISO 8601 válido e recente.
    expect(typeof body.updated_at).toBe("string");
    const parsedDate = new Date(body.updated_at);
    expect(parsedDate.toISOString()).toBe(body.updated_at);
    expect(Date.now() - parsedDate.getTime()).toBeLessThan(30_000);

    const db = body.dependencies.database;

    // Versão real reportada pelo servidor PostgreSQL.
    expect(typeof db.version).toBe("string");
    expect(db.version.length).toBeGreaterThan(0);

    // max_connections é um inteiro positivo.
    expect(Number.isInteger(db.max_connections)).toBe(true);
    expect(db.max_connections).toBeGreaterThan(0);

    // Há pelo menos a própria conexão desta requisição aberta, e nunca mais
    // conexões abertas do que o máximo permitido.
    expect(Number.isInteger(db.open_connections)).toBe(true);
    expect(db.open_connections).toBeGreaterThanOrEqual(1);
    expect(db.open_connections).toBeLessThanOrEqual(db.max_connections);
  });
});
