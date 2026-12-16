import { useEffect, useState } from "react";

export interface UseTypewriterOptions {
  velocidadeDigitacao?: number;
  velocidadeApagar?: number;
  pausa?: number;
}

function prefereMenosMovimento(): boolean {
  return typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Digita e apaga cada texto em sequência, em loop. Com movimento reduzido, mostra o primeiro texto fixo. */
export default function useTypewriter(
  textos: string[],
  { velocidadeDigitacao = 70, velocidadeApagar = 35, pausa = 1600 }: UseTypewriterOptions = {},
): string {
  const [indice, setIndice] = useState(0);
  const [tamanho, setTamanho] = useState(0);
  const [apagando, setApagando] = useState(false);
  const [estatico] = useState(prefereMenosMovimento);

  const textoAtual = textos[indice % textos.length] ?? "";

  useEffect(() => {
    if (estatico || textos.length === 0) return;

    const terminouDeDigitar = !apagando && tamanho === textoAtual.length;
    const terminouDeApagar = apagando && tamanho === 0;

    let atraso = apagando ? velocidadeApagar : velocidadeDigitacao;
    if (terminouDeDigitar) atraso = pausa;

    const timer = window.setTimeout(() => {
      if (terminouDeDigitar) {
        setApagando(true);
      } else if (terminouDeApagar) {
        setApagando(false);
        setIndice((atual) => (atual + 1) % textos.length);
      } else {
        setTamanho((atual) => atual + (apagando ? -1 : 1));
      }
    }, atraso);

    return () => window.clearTimeout(timer);
  }, [apagando, estatico, pausa, tamanho, textoAtual.length, textos.length, velocidadeApagar, velocidadeDigitacao]);

  return estatico ? textoAtual : textoAtual.slice(0, tamanho);
}
