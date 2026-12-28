import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  // Regras recomendadas do JavaScript (ESLint), aplicadas a todos os arquivos.
  js.configs.recommended,
  ...nextVitals,
  // Regras do Vitest aplicadas apenas aos arquivos de teste.
  {
    files: ["tests/**"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      // Proíbe mocks nos testes (AGENTS.md: endpoints devem ter testes e2e
      // reais, sem mocks). Bloqueia os métodos de mock/spy do objeto `vi`.
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          fn: "Não use mocks nos testes: eles devem acessar o servidor e o banco de verdade.",
          mock: "Não use mocks nos testes: eles devem acessar o servidor e o banco de verdade.",
          doMock:
            "Não use mocks nos testes: eles devem acessar o servidor e o banco de verdade.",
          spyOn:
            "Não use mocks nos testes: eles devem acessar o servidor e o banco de verdade.",
          mocked:
            "Não use mocks nos testes: eles devem acessar o servidor e o banco de verdade.",
        },
      ],
    },
  },
  // Desativa regras do ESLint que conflitam com o Prettier (deve vir por último).
  eslintConfigPrettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
