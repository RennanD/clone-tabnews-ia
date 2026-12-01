"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega react-confetti sob demanda, mantendo-o fora do bundle inicial
// (efeito puramente cosmético, disparado só após o carregamento da página).
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

// Dispara confete uma única vez ao carregar a página.
export default function ConfettiOnLoad() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    update();

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Só renderiza após medir a janela (evita render no estado inicial 0x0).
  if (size.width === 0) return null;

  return (
    <Confetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      gravity={0.15}
      recycle={false}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    />
  );
}
