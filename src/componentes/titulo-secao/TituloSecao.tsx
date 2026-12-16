export interface TituloSecaoProps {
  id: string;
  nome: string;
}

/** Título no formato de chamada de função, assinatura visual do site: nome( ). */
export default function TituloSecao({ id, nome }: TituloSecaoProps) {
  return (
    <h2 id={id} className="mb-10 font-display text-lg tracking-tight md:mb-14 md:text-2xl">
      <span className="text-verde">{nome}</span>
      <span className="text-branco">( )</span>
    </h2>
  );
}
