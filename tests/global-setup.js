import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export const BASE_URL = "http://localhost:3042";
const PORT = "3042";

// Mata o processo do servidor e toda a sua árvore (next start pode criar
// processos filhos), de forma portável entre Windows e Unix.
function killTree(child) {
  return new Promise((resolve) => {
    if (!child.pid || child.exitCode !== null) return resolve();

    child.once("exit", () => resolve());

    if (process.platform === "win32") {
      spawn("taskkill", ["/pid", String(child.pid), "/t", "/f"], {
        stdio: "ignore",
      });
    } else {
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch {
        child.kill("SIGTERM");
      }
    }

    // Rede de segurança caso o processo não encerre sozinho.
    setTimeout(resolve, 10_000).unref?.();
  });
}

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status === 404) return;
    } catch {
      // servidor ainda não aceitou conexões
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Servidor não respondeu em ${url} dentro de ${timeoutMs}ms`);
}

export default async function setup() {
  // Resolve o binário do Next e o executa com o Node atual, sem shell, para
  // manter o controle do PID e garantir o encerramento no teardown.
  const nextBin = require.resolve("next/dist/bin/next");

  const server = spawn(process.execPath, [nextBin, "start", "-p", PORT], {
    stdio: "inherit",
    detached: process.platform !== "win32",
    env: { ...process.env },
  });

  await waitForServer(BASE_URL);

  return async function teardown() {
    await killTree(server);
  };
}
