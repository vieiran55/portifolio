import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import LinkExterno from "@/componentes/link-externo/LinkExterno";
import { GITHUB_URL, LINKEDIN_URL } from "@/config/contato";
import { SECOES } from "@/config/secoes";
import useSecaoAtiva from "@/hooks/useSecaoAtiva";

const IDS_SECOES = SECOES.map((secao) => secao.id);

export default function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const secaoAtiva = useSecaoAtiva(IDS_SECOES);

  useEffect(() => {
    if (!menuAberto) return;
    const fecharComEsc = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setMenuAberto(false);
    };
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, [menuAberto]);

  const classeLink = (id: string) =>
    `transition-colors hover:text-verde ${secaoAtiva === id ? "text-verde" : "text-branco"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-preto/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#perfil" className="font-display text-base md:text-lg" aria-label="Antonio Vieira, voltar ao início">
          <span className="text-verde">ANTONIO</span> VIEIRA
        </a>

        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {SECOES.map(({ id, rotulo }) => (
              <li key={id}>
                <a href={`#${id}`} className={classeLink(id)} aria-current={secaoAtiva === id ? "true" : undefined}>
                  {rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 text-2xl lg:hidden"
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          {menuAberto ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
        </button>
      </div>

      {menuAberto && (
        <nav id="menu-mobile" aria-label="Seções" className="border-t border-white/5 bg-preto px-5 pb-6 lg:hidden">
          <ul className="flex flex-col py-2 text-lg">
            {SECOES.map(({ id, rotulo }) => (
              <li key={id}>
                <a href={`#${id}`} className={`block py-3 ${classeLink(id)}`} onClick={() => setMenuAberto(false)}>
                  {rotulo}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-6 border-t border-white/10 pt-5 text-cinza">
            <LinkExterno href={LINKEDIN_URL} className="flex items-center gap-2 hover:text-verde">
              <FaLinkedinIn aria-hidden /> LinkedIn
            </LinkExterno>
            <LinkExterno href={GITHUB_URL} className="flex items-center gap-2 hover:text-verde">
              <FaGithub aria-hidden /> GitHub
            </LinkExterno>
          </div>
        </nav>
      )}
    </header>
  );
}
