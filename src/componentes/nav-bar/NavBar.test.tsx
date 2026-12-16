import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NavBar from "@/componentes/nav-bar/NavBar";

describe("NavBar", () => {
  it("abre e fecha o menu mobile pelo botão", async () => {
    const usuario = userEvent.setup();
    render(<NavBar />);
    const botao = screen.getByRole("button", { name: "Abrir menu" });

    expect(botao).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("menu-mobile")).toBeNull();

    await usuario.click(botao);
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("menu-mobile")).not.toBeNull();

    await usuario.click(screen.getByRole("button", { name: "Fechar menu" }));
    expect(document.getElementById("menu-mobile")).toBeNull();
  });

  it("fecha o menu com Esc e ao escolher uma seção", async () => {
    const usuario = userEvent.setup();
    render(<NavBar />);

    await usuario.click(screen.getByRole("button", { name: "Abrir menu" }));
    await usuario.keyboard("{Escape}");
    expect(document.getElementById("menu-mobile")).toBeNull();

    await usuario.click(screen.getByRole("button", { name: "Abrir menu" }));
    const menu = document.getElementById("menu-mobile") as HTMLElement;
    const linkProjetos = Array.from(menu.querySelectorAll("a")).find((a) => a.textContent === "Projetos");
    await usuario.click(linkProjetos as HTMLAnchorElement);
    expect(document.getElementById("menu-mobile")).toBeNull();
  });
});
