import { useEffect, useRef, useState } from "react";
import Monograma from "@/components/monograma";

type Estado = "topo" | "capsula" | "recolhida";

const LARGURA: Record<Estado, string> = {
  topo: "min(100% - 24px, 1152px)",
  capsula: "min(100% - 24px, 640px)",
  recolhida: "min(100% - 24px, 58px)",
};

/**
 * Navbar retrátil: aberta no topo, recolhida no logo ao descer e em cápsula de vidro ao subir.
 * O foco do teclado e o mouse também reabrem a navbar recolhida.
 */
export default function Navbar() {
  const [estado, setEstado] = useState<Estado>("topo");
  const ultimo = useRef(0);

  useEffect(() => {
    ultimo.current = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      const delta = y - ultimo.current;
      if (y <= 24) setEstado("topo");
      else if (Math.abs(delta) < 6) return; // ignora tremidas
      else setEstado(delta > 0 ? "recolhida" : "capsula");
      ultimo.current = y;
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  const reabrir = () => setEstado((e) => (e === "recolhida" ? "capsula" : e));
  const recolhida = estado === "recolhida";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center">
      <div
        onFocus={reabrir}
        onPointerEnter={(e) => e.pointerType === "mouse" && reabrir()}
        style={{ width: LARGURA[estado] }}
        className={`navbar pointer-events-auto flex h-[58px] items-center overflow-hidden rounded-full border px-[10px] ${estado === "topo" ? "border-transparent" : "navbar-vidro"}`}
      >
        <a href="#inicio" aria-label="Kova Technologies, voltar ao início" className="group flex shrink-0 items-center rounded-full font-semibold tracking-tight whitespace-nowrap">
          <Monograma className="size-9 shrink-0 transition-transform duration-500 group-hover:-rotate-12" />
          <span className={`flex pl-3 transition-opacity duration-200 ${recolhida ? "opacity-0" : ""}`}>
            Kova
            <span className={`max-[359px]:hidden overflow-hidden whitespace-pre transition-[max-width,opacity] duration-500 ${estado === "topo" ? "max-w-40" : "max-w-0 opacity-0"}`}> Technologies</span>
          </span>
        </a>
        <nav aria-label="Principal" className={`ml-auto flex shrink-0 items-center gap-5 pl-5 text-[16px] font-medium transition-opacity duration-200 ${recolhida ? "pointer-events-none opacity-0" : ""}`}>
          <a href="#como-funciona" className="link-traco hidden md:inline">Como funciona</a>
          <a href="#portfolio" className="link-traco hidden sm:inline">Exemplos</a>
          <a href="#conselhos" className="link-traco hidden sm:inline">Conselhos</a>
          <a href="#duvidas" className="link-traco hidden sm:inline">Dúvidas</a>
          <a href="#contato" className="botao botao-musgo h-10 px-5 text-[16px]">Contato</a>
        </nav>
      </div>
    </header>
  );
}
