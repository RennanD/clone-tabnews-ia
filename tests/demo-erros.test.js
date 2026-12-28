import { describe, it, expect, vi } from "vitest";

const BASE_URL = "http://localhost:3042";

// Arquivo proposital para demonstrar que lint e testes bloqueiam problemas.
describe("Demo de erros propositais", () => {
  it("usa um mock em vez de acessar o servidor de verdade", async () => {
    // Variável nunca usada: deve ser pega pelo no-unused-vars (js.recommended).
    const naoUsada = 42;

    // Mock: deve ser pego pelo vitest/no-restricted-vi-methods.
    const fakeFetch = vi.fn(async () => ({ status: 200 }));
    const res = await fakeFetch(BASE_URL + "/api/v1/status");

    expect(res.status).toBe(200);
  });

  it("tem um expect que nunca é executado", async () => {
    const casos = [];

    // O único expect do teste está em um callback sobre uma lista vazia, então
    // nenhuma asserção roda: deve falhar por expect.requireAssertions.
    casos.forEach((caso) => {
      expect(caso).toBe(true);
    });
  });
});
