import type { ReactNode } from "react";

export interface SecaoProps {
  id: string;
  children: ReactNode;
  className?: string;
  conteudoClassName?: string;
}

export default function Secao({ id, children, className = "", conteudoClassName = "" }: SecaoProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`w-full py-20 md:py-28 ${className}`}>
      <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${conteudoClassName}`}>{children}</div>
    </section>
  );
}
