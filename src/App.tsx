import { useEffect, useState } from "react";
import HeroCortinaDividida from "@/components/integra/hero-cortina-dividida";
import HeroParede3d from "@/components/integra/hero-parede-3d";
import Reveal from "@/components/reveal";

function KovaMonograma({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <circle cx="32" cy="32" r="32" fill="#14181D" />
      <rect x="20" y="16" width="7" height="32" fill="#F6F4EF" />
      <path d="M45 16 31 32l14 16" fill="none" stroke="#9DB8A6" strokeWidth="7" />
    </svg>
  );
}

const ANO = new Date().getFullYear();

function useRolou(limite = 8) {
  const [rolou, setRolou] = useState(false);
  useEffect(() => {
    const on = () => setRolou(window.scrollY > limite);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [limite]);
  return rolou;
}

export default function App() {
  const rolou = useRolou();

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 ${
          rolou ? "border-pedra/70 bg-osso/85 shadow-suave" : "border-transparent bg-osso/0"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" className="group flex items-center gap-3 font-semibold tracking-tight">
            <KovaMonograma className="size-9 shadow-[0_6px_14px_-6px_rgba(20,24,29,.7)] rounded-full transition-transform duration-500 group-hover:-rotate-12" />
            <span>Kova Technologies</span>
          </a>
          <nav className="flex items-center gap-2 sm:gap-5">
          <a href="#portfolio" className="hidden text-[15px] font-medium text-ardosia transition hover:text-tinta sm:inline">
            Portfólio
          </a>
          <a
            href="#contato"
            className="rounded-full px-4 py-2 text-[15px] font-medium text-musgo ring-1 ring-musgo/30 transition duration-300 hover:bg-musgo hover:text-osso hover:shadow-[0_10px_20px_-10px_rgba(78,106,89,.9)] hover:ring-musgo"
          >
            Contato
          </a>
          </nav>
        </div>
      </header>

      <main>
        <HeroCortinaDividida cta="Quero conversar" href="#contato" />
        <HeroParede3d
          title="Modelos de site para cada tipo de cuidado."
          subtitle="Psicologia, fisioterapia, nutrição e outros. Cada um com estrutura clara e contato a um toque."
          cta="Quero um assim"
          href="#contato"
        />
      </main>

      <footer id="contato" className="relative flow-root bg-tinta text-osso">
        {/* faixa de chamada, sobreposta à borda do rodapé */}
        <div className="px-3 md:px-5">
          <Reveal className="mx-auto -mt-6 max-w-6xl md:-mt-10">
            <div className="relative overflow-hidden rounded-[24px] bg-ardosia px-6 py-10 shadow-funda ring-1 ring-osso/10 md:flex md:items-center md:justify-between md:gap-10 md:px-12 md:py-12">
              <div aria-hidden className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(rgba(157,184,166,.25) 1px, transparent 1.4px)", backgroundSize: "22px 22px" }} />
              <div className="relative">
                <p className="text-[13px] font-medium tracking-[0.14em] text-musgo-claro uppercase">Próximo passo</p>
                <h2 className="mt-3 max-w-[20ch] text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.1] font-semibold tracking-tight">
                  Tem um monte de ideia solta? A gente organiza com você.
                </h2>
              </div>
              <a
                href="#contato"
                className="group relative mt-6 inline-flex h-12 shrink-0 items-center gap-3 rounded-full bg-musgo-claro pr-2 pl-6 text-[16px] font-medium text-tinta shadow-[0_14px_28px_-14px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-osso md:mt-0"
              >
                Quero conversar
                <span className="grid size-8 place-items-center rounded-full bg-tinta text-musgo-claro transition-transform duration-300 group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pt-14 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-3 font-semibold">
              <KovaMonograma className="size-9 rounded-full ring-1 ring-ardosia" />
              Kova Technologies
            </p>
            <p className="mt-3 text-[16px] text-osso/70">Sites e links de bio para quem cuida de pessoas.</p>
          </div>
          <p className="text-[16px] text-musgo-claro">[CONTATO A DEFINIR]</p>
        </div>
        <div className="mx-auto max-w-6xl border-t border-osso/10 px-5 py-6 text-[13px] text-osso/50">© {ANO} Kova Technologies</div>
      </footer>
    </>
  );
}
