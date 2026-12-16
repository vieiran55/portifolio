import { useEffect, useState } from "react";

/** Retorna o id da seção que ocupa a faixa central da tela. */
export default function useSecaoAtiva(ids: string[]): string | undefined {
  const [ativa, setAtiva] = useState<string>();
  const chave = ids.join(",");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((entrada) => entrada.isIntersecting);
        if (visivel) setAtiva(visivel.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    chave.split(",").forEach((id) => {
      const elemento = document.getElementById(id);
      if (elemento) observer.observe(elemento);
    });

    return () => observer.disconnect();
  }, [chave]);

  return ativa;
}
