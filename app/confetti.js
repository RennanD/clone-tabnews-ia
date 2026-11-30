"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega react-confetti sob demanda, mantendo-o fora do bundle inicial
// (efeito puramente cosmético, disparado só após o carregamento da página).
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

// Dispara confete uma única vez ao carregar a página.
export default function ConfettiOnLoad() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [run, setRun] = useState(false);

  useEffect(() => {
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    update();
    setRun(true);

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!run) return null;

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
