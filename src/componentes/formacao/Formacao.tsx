import Secao from "@/componentes/secao/Secao";
import TituloSecao from "@/componentes/titulo-secao/TituloSecao";
import dados from "@/dados/formacao.json";
import type { Formacao as FormacaoItem } from "@/tipos/conteudo";

const formacoes: FormacaoItem[] = dados;

export default function Formacao() {
  return (
    <Secao id="formacao">
      <TituloSecao id="formacao-titulo" nome="formacao" />
      <ul className="divide-y divide-white/10 border-y border-white/10">
        {formacoes.map(({ titulo, instituicao, ano }) => (
          <li key={titulo} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <div>
              <h3 className="text-lg font-semibold">{titulo}</h3>
              <p className="text-cinza">{instituicao}</p>
            </div>
            <span className="shrink-0 text-sm text-cinza">{ano}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-cinza">Idiomas: português nativo, inglês intermediário.</p>
    </Secao>
  );
}
