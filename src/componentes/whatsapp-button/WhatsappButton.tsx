import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import LinkExterno from "@/componentes/link-externo/LinkExterno";
import { WHATSAPP_ORCAMENTO_URL } from "@/config/contato";

/** Botão flutuante; só aparece depois do hero, que já tem o próprio link de WhatsApp. */
export default function WhatsappButton() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const atualizar = () => setVisivel(window.scrollY > window.innerHeight * 0.7);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    return () => window.removeEventListener("scroll", atualizar);
  }, []);

  return (
    <LinkExterno
      href={WHATSAPP_ORCAMENTO_URL}
      aria-label="Pedir orçamento pelo WhatsApp"
      tabIndex={visivel ? undefined : -1}
      aria-hidden={visivel ? undefined : true}
      className={`fixed bottom-5 left-5 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-3xl text-white shadow-lg shadow-black/50 transition-[opacity,transform] duration-300 hover:scale-105 ${
        visivel ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <FaWhatsapp aria-hidden />
    </LinkExterno>
  );
}
