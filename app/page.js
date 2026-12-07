import ConfettiOnLoad from "./confetti";

// Lê o total de conteúdos publicados no TabNews.
// Entra no Data Cache do Next (ISR): a página é pré-renderizada e servida
// estaticamente, revalidando em segundo plano no máximo a cada 5 min — em vez
// de bloquear a renderização numa chamada à API externa a cada acesso.
async function getTotalConteudos() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { next: { revalidate: 300 } },
    );

    if (!res.ok) return null;

    const total = res.headers.get("x-pagination-total-rows");
    return total ? Number(total) : null;
  } catch {
    return null;
  }
}

// Estilos içados para o escopo do módulo: criados uma única vez, em vez de
// um novo objeto a cada render.
const styles = {
  main: {
    minHeight: "100dvh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "1.5rem",
    padding: "2rem 1rem",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    color: "#0f172a",
  },
  badge: {
    fontSize: "0.85rem",
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#2563eb",
  },
  lead: {
    maxWidth: "42rem",
    fontSize: "1.5rem",
    lineHeight: 1.5,
    fontWeight: 500,
    margin: 0,
  },
  counter: {
    fontSize: "1.1rem",
    color: "#475569",
    margin: 0,
  },
  counterStrong: {
    color: "#0f172a",
  },
  cta: {
    display: "inline-block",
    padding: "0.65rem 1.4rem",
    borderRadius: "0.6rem",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    textDecoration: "none",
  },
};

export default async function Home() {
  const total = await getTotalConteudos();

  return (
    <main style={styles.main}>
      <span style={styles.badge}>🚧 Em construção</span>

      <p style={styles.lead}>
        Estamos neste exato momento construindo o TabNews, um lugar na internet
        para quem trabalha com tecnologia e precisa consumir conteúdos com valor
        concreto.
      </p>

      <p style={styles.counter}>
        {total !== null ? (
          <>
            Já existem{" "}
            <strong style={styles.counterStrong}>
              {total.toLocaleString("pt-BR")}
            </strong>{" "}
            conteúdos publicados no TabNews.
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados agora."
        )}
      </p>

      <a
        href="https://www.tabnews.com.br/"
        target="_blank"
        rel="noopener noreferrer"
        style={styles.cta}
      >
        Visitar o site oficial →
      </a>

      <ConfettiOnLoad />
    </main>
  );
}
