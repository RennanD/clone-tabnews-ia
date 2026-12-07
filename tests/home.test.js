import { describe, it, expect } from "vitest";

const BASE_URL = "http://localhost:3042";

describe("Home", () => {
  it('retorna 200 e mostra "em construção"', async () => {
    const res = await fetch(BASE_URL + "/");

    expect(res.status).toBe(200);

    const html = await res.text();
    expect(html.toLowerCase()).toContain("em construção");
  });
});

describe("Rota inexistente", () => {
  it("retorna 404", async () => {
    const res = await fetch(BASE_URL + "/esta-rota-nao-existe");

    expect(res.status).toBe(404);
  });
});
