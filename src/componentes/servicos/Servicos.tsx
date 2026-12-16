import iconeApp from "@/assets/icone-app.webp";
import iconeDesign from "@/assets/icone-design.webp";
import iconeSite from "@/assets/icone-site.webp";
import modelo from "@/assets/servicos-modelo.webp";
import LinkExterno from "@/componentes/link-externo/LinkExterno";
import Secao from "@/componentes/secao/Secao";
import TituloSecao from "@/componentes/titulo-secao/TituloSecao";
import { WHATSAPP_ORCAMENTO_URL } from "@/config/contato";

const SERVICOS = [
  { titulo: "Desenvolvimento de sites", descricao: "Sites personalizados que destacam sua marca.", icone: iconeSite },
  { titulo: "Design", descricao: "Design impactante para elevar sua identidade visual.", icone: iconeDesign },
  { titulo: "Desenvolvimento de aplicativos", descricao: "Aplicativos intuitivos que transformam ideias em experiências.", icone: iconeApp },
];

export default function Servicos() {
  return (
    <Secao id="servicos" className="bg-gradient-to-b from-preto via-azul-escuro to-azul">
      <TituloSecao id="servicos-titulo" nome="servicos" />

      <div className="grid items-end gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <img
          src={modelo}
          alt=""
          width={547}
          height={820}
          loading="lazy"
          decoding="async"
          className="mx-auto hidden w-full max-w-xs md:block"
        />

        <div>
          <p className="font-display text-xl leading-snug md:text-2xl">
            Precisa transformar sua <span className="text-verde">presença online?</span>
          </p>
          <ul className="mt-10 space-y-6">
            {SERVICOS.map(({ titulo, descricao, icone }) => (
              <li key={titulo} className="flex items-center gap-5 rounded-lg bg-preto/40 p-5">
                <img src={icone} alt="" width={64} height={64} loading="lazy" decoding="async" className="size-14 shrink-0 rounded-md bg-cinza-claro p-2" />
                <div>
                  <h3 className="text-lg font-semibold">{titulo}</h3>
                  <p className="text-branco/75">{descricao}</p>
                </div>
              </li>
            ))}
          </ul>
          <LinkExterno
            href={WHATSAPP_ORCAMENTO_URL}
            className="mt-10 inline-block rounded-md bg-verde px-5 py-3 font-semibold text-preto transition-colors hover:bg-branco"
          >
            Pedir orçamento no WhatsApp
          </LinkExterno>
        </div>
      </div>
    </Secao>
  );
}
