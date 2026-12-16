import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin } from "react-icons/fi";
import logo from "@/assets/logo-cvtrsy.webp";
import LinkExterno from "@/componentes/link-externo/LinkExterno";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, LINKTREE_URL, TELEFONE_EXIBICAO, WHATSAPP_URL } from "@/config/contato";
import { SECOES } from "@/config/secoes";

const linkClasse = "flex items-center gap-3 hover:text-verde";

export default function Rodape() {
  return (
    <footer className="border-t border-white/10 bg-preto">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[auto_1fr_1fr] md:gap-16 md:px-8">
        <LinkExterno href={LINKTREE_URL} aria-label="Links de Antonio Vieira no Linktree" className="w-fit">
          <img src={logo} alt="" width={160} height={160} loading="lazy" decoding="async" className="size-24" />
        </LinkExterno>

        <nav aria-label="Seções do rodapé">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-cinza">
            {SECOES.map(({ id, rotulo }) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-verde">{rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-3 text-cinza">
          <li>
            <LinkExterno href={WHATSAPP_URL} className={linkClasse}>
              <FaWhatsapp aria-hidden /> {TELEFONE_EXIBICAO}
            </LinkExterno>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className={linkClasse}>
              <FiMail aria-hidden /> {EMAIL}
            </a>
          </li>
          <li>
            <LinkExterno href={LINKEDIN_URL} className={linkClasse}>
              <FaLinkedinIn aria-hidden /> linkedin.com/in/antoniov55
            </LinkExterno>
          </li>
          <li>
            <LinkExterno href={GITHUB_URL} className={linkClasse}>
              <FaGithub aria-hidden /> github.com/vieiran55
            </LinkExterno>
          </li>
          <li className="flex items-center gap-3">
            <FiMapPin aria-hidden /> Brasília, DF
          </li>
        </ul>
      </div>
      <p className="border-t border-white/5 py-6 text-center text-sm text-cinza">
        © {new Date().getFullYear()} Antonio Vieira. Todos os direitos reservados.
      </p>
    </footer>
  );
}
