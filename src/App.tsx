import Experiencias from "@/componentes/experiencias/Experiencias";
import Formacao from "@/componentes/formacao/Formacao";
import NavBar from "@/componentes/nav-bar/NavBar";
import Perfil from "@/componentes/perfil/Perfil";
import Projetos from "@/componentes/projetos/Projetos";
import Rodape from "@/componentes/rodape/Rodape";
import Servicos from "@/componentes/servicos/Servicos";
import Skills from "@/componentes/skills/Skills";
import Sobre from "@/componentes/sobre/Sobre";
import WhatsappButton from "@/componentes/whatsapp-button/WhatsappButton";

export default function App() {
  return (
    <>
      <a
        href="#sobre"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-verde focus:px-4 focus:py-2 focus:text-preto"
      >
        Pular para o conteúdo
      </a>
      <NavBar />
      <main>
        <Perfil />
        <Sobre />
        <Skills />
        <Servicos />
        <Projetos />
        <Experiencias />
        <Formacao />
      </main>
      <Rodape />
      <WhatsappButton />
    </>
  );
}
