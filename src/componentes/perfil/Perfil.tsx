import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import LinkExterno from "@/componentes/link-externo/LinkExterno";
import { GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from "@/config/contato";
import useTypewriter from "@/hooks/useTypewriter";

const ESPECIALIDADES = ["Full Stack", "Java · Spring Boot", "React · TypeScript", "PostgreSQL"];

export default function Perfil() {
  const especialidade = useTypewriter(ESPECIALIDADES);

  return (
    <section
      id="perfil"
      aria-labelledby="perfil-titulo"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-preto bg-[url('/images/ceu-estrelado.webp')] bg-cover bg-center pt-16"
    >
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-preto/30 via-preto/40 to-preto" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-10 px-5 py-16 md:flex-row md:justify-between md:px-8">
        <div className="w-full md:max-w-[42rem]">
          <p className="text-lg text-cinza md:text-xl">Olá, eu sou</p>
          <h1
            id="perfil-titulo"
            className="mt-3 font-display text-[clamp(1.35rem,7.2vw,2.6rem)] leading-tight text-verde md:whitespace-nowrap lg:text-[3.05rem]"
          >
            {"< Antonio Vieira />"}
          </h1>
          <p className="mt-5 flex min-h-[2.2em] flex-wrap items-baseline gap-x-2 text-xl md:text-2xl">
            <span>Desenvolvedor</span>
            <span className="font-semibold" aria-hidden>
              {especialidade}
              <span className="ml-0.5 inline-block h-[1em] w-[0.08em] translate-y-[0.12em] animate-caret bg-verde" />
            </span>
            <span className="sr-only">Full Stack: Java, Spring Boot, React, TypeScript e PostgreSQL</span>
          </p>
          <p className="mt-6 max-w-[34rem] text-cinza md:text-lg">
            14 anos de TI no setor público. Hoje desenvolvo sistemas administrativos e financeiros no
            Tribunal de Justiça de Goiás.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#experiencias"
              className="rounded-md bg-verde px-5 py-3 font-semibold text-preto transition-colors hover:bg-branco"
            >
              Ver experiências
            </a>
            <LinkExterno
              href={WHATSAPP_URL}
              className="flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 font-semibold transition-colors hover:border-verde hover:text-verde"
            >
              <FaWhatsapp aria-hidden /> Falar no WhatsApp
            </LinkExterno>
            <div className="flex gap-1 text-xl text-cinza">
              <LinkExterno href={LINKEDIN_URL} aria-label="LinkedIn" className="p-2 hover:text-verde">
                <FaLinkedinIn aria-hidden />
              </LinkExterno>
              <LinkExterno href={GITHUB_URL} aria-label="GitHub" className="p-2 hover:text-verde">
                <FaGithub aria-hidden />
              </LinkExterno>
            </div>
          </div>
        </div>

        <img
          src="/images/avatar.webp"
          srcSet="/images/avatar-320.webp 320w, /images/avatar.webp 560w"
          sizes="(min-width: 1024px) 416px, (min-width: 768px) 320px, (min-width: 640px) 288px, 240px"
          alt="Foto de Antonio Vieira cercado pelos logos de Java, React e Spring"
          width={560}
          height={560}
          decoding="async"
          className="w-60 shrink-0 sm:w-72 md:w-80 lg:w-[26rem]"
        />
      </div>
    </section>
  );
}
