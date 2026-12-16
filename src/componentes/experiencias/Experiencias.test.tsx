import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Experiencias from "@/componentes/experiencias/Experiencias";
import dados from "@/dados/experiencias.json";
import type { Experiencia } from "@/tipos/conteudo";

const experiencias: Experiencia[] = [
  { empresa: "Empresa A", cargo: "Dev", periodo: "2025 – atual", contexto: "Contexto A", atividades: ["Atividade A"] },
  { empresa: "Empresa B", cargo: "Dev", periodo: "2024 – 2025", contexto: "Contexto B", atividades: ["Atividade B"] },
];

describe("Experiencias", () => {
  it("renderiza todas as experiências do JSON", () => {
    render(<Experiencias />);
    expect(screen.getAllByRole("button")).toHaveLength(dados.length);
  });

  it("abre só a experiência mais recente por padrão", () => {
    render(<Experiencias experiencias={experiencias} />);

    expect(screen.getByRole("button", { name: /Empresa A/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Atividade A")).toBeVisible();
    expect(screen.getByRole("button", { name: /Empresa B/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Atividade B")).not.toBeVisible();
  });

  it("alterna a experiência ao clicar no cabeçalho", async () => {
    const usuario = userEvent.setup();
    render(<Experiencias experiencias={experiencias} />);
    const botaoB = screen.getByRole("button", { name: /Empresa B/ });

    await usuario.click(botaoB);
    expect(botaoB).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Atividade B")).toBeVisible();

    await usuario.click(botaoB);
    expect(botaoB).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Atividade B")).not.toBeVisible();
  });
});
