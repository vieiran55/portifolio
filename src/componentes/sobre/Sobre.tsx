import LinkExterno from "@/componentes/link-externo/LinkExterno";
import Secao from "@/componentes/secao/Secao";
import TituloSecao from "@/componentes/titulo-secao/TituloSecao";
import { WHATSAPP_URL } from "@/config/contato";

const cardClasse = "flex items-center justify-between gap-4 rounded-lg bg-grafite px-6 py-5";
const linkClasse = "mt-1 inline-block text-cinza underline decoration-verde underline-offset-4 hover:text-verde";

export default function Sobre() {
  return (
    <Secao id="sobre">
      <TituloSecao id="sobre-titulo" nome="sobreMim" />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="max-w-[68ch] space-y-5 text-lg leading-relaxed">
          <p>
            Sou desenvolvedor full stack com 14 anos de TI no setor público, especializado em Java e
            Spring Boot no backend e React no frontend.
          </p>
          <p className="text-branco/80">
            Hoje atuo em sistemas administrativos e financeiros do Tribunal de Justiça de Goiás e em
            soluções de gerenciamento de serviços de TI (ITIL) para órgãos públicos, com experiência
            em integrações, controle de acesso com Keycloak, auditoria e modernização de sistemas
            legados.
          </p>
          <p className="text-branco/80">
            Antes do desenvolvimento, foram 8 anos na seção de informática do Exército, com
            infraestrutura, sistemas e contratos de TI.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className={cardClasse}>
            <div>
              <h3 className="font-display text-sm">Desenvolvedor Full Stack</h3>
              <a href="#projetos" className={linkClasse}>Ver projetos</a>
            </div>
            <span aria-hidden className="font-display text-3xl text-verde">{"</>"}</span>
          </div>
          <div className={cardClasse}>
            <div>
              <h3 className="font-display text-sm">Freelancer</h3>
              <LinkExterno href={WHATSAPP_URL} className={linkClasse}>Entre em contato comigo</LinkExterno>
            </div>
            <span aria-hidden className="font-display text-3xl text-verde">{"{}"}</span>
          </div>
        </div>
      </div>
    </Secao>
  );
}
