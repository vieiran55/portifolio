import docker from "@/assets/skills/docker.svg";
import java from "@/assets/skills/java.svg";
import postgresql from "@/assets/skills/postgresql.svg";
import react from "@/assets/skills/react.svg";
import spring from "@/assets/skills/spring.svg";
import typescript from "@/assets/skills/typescript.svg";
import Secao from "@/componentes/secao/Secao";
import TituloSecao from "@/componentes/titulo-secao/TituloSecao";
import competencias from "@/dados/competencias.json";
import type { GrupoCompetencias } from "@/tipos/conteudo";

const PRINCIPAIS = [
  { nome: "Java", icone: java },
  { nome: "Spring Boot", icone: spring },
  { nome: "React", icone: react },
  { nome: "TypeScript", icone: typescript },
  { nome: "PostgreSQL", icone: postgresql },
  { nome: "Docker", icone: docker },
];

const grupos: GrupoCompetencias[] = competencias;

export default function Skills() {
  return (
    <Secao id="skills">
      <TituloSecao id="skills-titulo" nome="skills" />

      <ul className="grid grid-cols-3 gap-6 sm:grid-cols-6" aria-label="Tecnologias principais">
        {PRINCIPAIS.map(({ nome, icone }) => (
          <li key={nome} className="flex flex-col items-center gap-3 text-sm text-cinza">
            <img src={icone} alt="" width={56} height={56} loading="lazy" decoding="async" className="size-12 md:size-14" />
            {nome}
          </li>
        ))}
      </ul>

      <dl className="mt-16 divide-y divide-white/10 border-y border-white/10">
        {grupos.map(({ categoria, itens }) => (
          <div key={categoria} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
            <dt className="font-display text-sm text-verde">{categoria}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {itens.map((item) => (
                  <li key={item} className="rounded border border-white/15 px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Secao>
  );
}
