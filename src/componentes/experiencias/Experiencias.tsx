import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import Secao from "@/componentes/secao/Secao";
import TituloSecao from "@/componentes/titulo-secao/TituloSecao";
import dados from "@/dados/experiencias.json";
import type { Experiencia } from "@/tipos/conteudo";

const experienciasPadrao: Experiencia[] = dados;

export interface ExperienciasProps {
  experiencias?: Experiencia[];
}

export default function Experiencias({ experiencias = experienciasPadrao }: ExperienciasProps) {
  const [abertas, setAbertas] = useState<Set<number>>(() => new Set([0]));

  const alternar = (indice: number) => {
    setAbertas((atual) => {
      const proximo = new Set(atual);
      if (proximo.has(indice)) proximo.delete(indice);
      else proximo.add(indice);
      return proximo;
    });
  };

  return (
    <Secao id="experiencias" className="bg-gradient-to-b from-preto from-10% to-azul">
      <TituloSecao id="experiencias-titulo" nome="experiencias" />

      <ol className="relative border-l-2 border-verde/40 pl-7 md:pl-10">
        {experiencias.map((experiencia, indice) => {
          const aberta = abertas.has(indice);
          const idConteudo = `experiencia-${indice}`;
          return (
            <li key={`${experiencia.empresa}-${experiencia.periodo}`} className="relative pb-10 last:pb-0">
              <span
                aria-hidden
                className={`absolute top-1.5 -left-[2.3rem] size-4 rounded-full border-2 border-verde md:-left-[3.05rem] ${
                  aberta ? "bg-verde" : "bg-preto"
                }`}
              />
              <button
                type="button"
                aria-expanded={aberta}
                aria-controls={idConteudo}
                onClick={() => alternar(indice)}
                className="group flex w-full items-start justify-between gap-4 text-left"
              >
                <span>
                  <span className="block text-sm text-cinza">{experiencia.periodo}</span>
                  <h3 className="mt-1 text-xl font-semibold group-hover:text-verde">{experiencia.empresa}</h3>
                  <span className="block text-branco/85">{experiencia.cargo}</span>
                </span>
                <FiChevronDown
                  aria-hidden
                  className={`mt-6 shrink-0 text-xl text-cinza transition-transform ${aberta ? "rotate-180" : ""}`}
                />
              </button>

              <div id={idConteudo} hidden={!aberta} className="mt-4 max-w-[72ch]">
                <p className="text-sm text-cinza">{experiencia.contexto}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-branco/85 marker:text-verde">
                  {experiencia.atividades.map((atividade) => (
                    <li key={atividade}>{atividade}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Secao>
  );
}
