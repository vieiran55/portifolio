import { act, renderHook } from "@testing-library/react";
import useTypewriter from "@/hooks/useTypewriter";

function mockMovimentoReduzido(reduzido: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({ matches: reduzido }) as unknown as typeof window.matchMedia;
}

/** Cada passo agenda o próximo timer só depois do re-render, então avança um timer por vez. */
function avancarTimers(quantidade: number) {
  for (let i = 0; i < quantidade; i += 1) {
    act(() => {
      vi.runOnlyPendingTimers();
    });
  }
}

describe("useTypewriter", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("digita o primeiro texto letra a letra", () => {
    mockMovimentoReduzido(false);
    const { result } = renderHook(() => useTypewriter(["Java"]));

    expect(result.current).toBe("");
    avancarTimers(1);
    expect(result.current).toBe("J");
    avancarTimers(3);
    expect(result.current).toBe("Java");
  });

  it("apaga e passa para o próximo texto depois da pausa", () => {
    mockMovimentoReduzido(false);
    const { result } = renderHook(() => useTypewriter(["ab", "cd"]));

    avancarTimers(2);
    expect(result.current).toBe("ab");
    avancarTimers(1); // pausa e começa a apagar
    avancarTimers(2);
    expect(result.current).toBe("");
    avancarTimers(1); // troca para o próximo texto
    avancarTimers(2);
    expect(result.current).toBe("cd");
  });

  it("mostra o primeiro texto completo quando o usuário prefere menos movimento", () => {
    mockMovimentoReduzido(true);
    const { result } = renderHook(() => useTypewriter(["Full Stack", "React"]));

    expect(result.current).toBe("Full Stack");
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current).toBe("Full Stack");
  });
});
