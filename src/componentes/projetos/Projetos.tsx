import { FiArrowUpRight } from "react-icons/fi";
import LinkExterno from "@/componentes/link-externo/LinkExterno";
import Secao from "@/componentes/secao/Secao";
import TituloSecao from "@/componentes/titulo-secao/TituloSecao";
import dados from "@/dados/projetos.json";
import type { Projeto } from "@/tipos/conteudo";

const projetos: Projeto[] = dados;

export default function Projetos() {
  return (
    <Secao id="projetos">
      <TituloSecao id="projetos-titulo" nome="projetos" />
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projetos.map((projeto) => (
          <li key={projeto.titulo}>
            <LinkExterno href={projeto.site} className="group block">
              <div className="overflow-hidden rounded-lg border border-white/10 transition-colors group-hover:border-verde">
                <img
                  src={projeto.imagem}
                  alt={`Página inicial de ${projeto.titulo}`}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <h3 className="mt-4 flex items-center gap-1 text-lg font-semibold group-hover:text-verde">
                {projeto.titulo}
                <FiArrowUpRight aria-hidden className="text-cinza group-hover:text-verde" />
              </h3>
              <p className="mt-1 text-cinza">{projeto.descricao}</p>
            </LinkExterno>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
