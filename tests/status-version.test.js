import { describe, it } from "vitest";

const BASE_URL = "http://localhost:3042";

describe("GET /api/v1/status — versão do banco", () => {
  it("deveria validar a versão do banco, mas está sem expect", async () => {
    const res = await fetch(BASE_URL + "/api/v1/status");
    await res.json();
    // BUG PROPOSITAL: teste sem nenhum expect. Passa vazio (falsa confiança) e
    // não pega a versão errada devolvida pela rota. O eslint-plugin-vitest
    // (regra vitest/expect-expect) deve reprovar este teste no CI.
  });
});
