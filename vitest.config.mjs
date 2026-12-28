import { defineConfig } from "vitest/config";

// Testes de integração rodam contra o build de produção servido por `next start`.
// O servidor sobe no globalSetup e é encerrado no teardown.
export default defineConfig({
  test: {
    globalSetup: "./tests/global-setup.js",
    // O build já roda antes via script; aqui só precisamos de tempo para o
    // servidor responder e para as requisições HTTP.
    testTimeout: 30_000,
    hookTimeout: 60_000,
    include: ["tests/**/*.test.js"],
    // Todo teste precisa ter ao menos uma asserção `expect` executada; evita
    // que um teste passe por acidente quando um `expect` nunca roda.
    expect: {
      requireAssertions: true,
    },
  },
});
