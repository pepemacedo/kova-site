import { useState } from "react";

type HeroParede3dProps = {
  title?: string;
  subtitle?: string;
  cta?: string;
  href?: string;
};

/**
 * Hero Parede 3D — Integra Sites, versão Kova.
 * Colunas animadas dentro de um plano com rotateX/rotateZ.
 * Adaptações: cartões viram miniaturas de site nas cores da marca (sem arco-íris,
 * degradê ou brilho), título em h2 (a página já tem h1) e um painel sólido atrás do texto.
 */

type Tema = { fundo: string; texto: string; linha: string; acento: string; imagem: string };

const TEMAS: Tema[] = [
  { fundo: "bg-osso", texto: "text-tinta", linha: "bg-tinta/15", acento: "bg-musgo", imagem: "bg-pedra" },
  { fundo: "bg-pedra", texto: "text-tinta", linha: "bg-tinta/15", acento: "bg-tinta", imagem: "bg-musgo-claro/60" },
  { fundo: "bg-ardosia", texto: "text-osso", linha: "bg-osso/25", acento: "bg-musgo-claro", imagem: "bg-tinta/40" },
  { fundo: "bg-musgo", texto: "text-osso", linha: "bg-osso/30", acento: "bg-osso", imagem: "bg-tinta/25" },
  { fundo: "bg-tinta", texto: "text-osso", linha: "bg-osso/20", acento: "bg-musgo-claro", imagem: "bg-ardosia" },
];

const NICHOS = ["Psicologia", "Fisioterapia", "Nutrição", "Pilates", "Fonoaudiologia", "Link de bio", "Terapia", "Psicopedagogia", "Odontologia", "Link de bio"];

function Cartao({ i }: { i: number }) {
  const t = TEMAS[i % TEMAS.length];
  const variante = i % 3;
  return (
    <div className={`relative h-44 w-56 shrink-0 overflow-hidden rounded-2xl ${t.fundo} ${t.texto} shadow-[0_24px_40px_-20px_rgba(0,0,0,.8)] ring-1 ring-osso/10`}>
      {/* barra do navegador */}
      <div className="flex items-center gap-1 px-3 pt-2.5">
        {[0, 1, 2].map((k) => <span key={k} className={`size-1.5 rounded-full ${t.linha}`} />)}
        <span className={`ml-auto h-1.5 w-8 rounded-full ${t.linha}`} />
      </div>
      {/* conteúdo da miniatura: três arranjos diferentes */}
      {variante === 0 && (
        <div className="grid grid-cols-[1fr_0.8fr] gap-3 px-3 pt-3">
          <div className="space-y-1.5">
            <span className={`block h-2.5 w-full rounded-full ${t.linha}`} />
            <span className={`block h-2.5 w-3/4 rounded-full ${t.linha}`} />
            <span className={`mt-3 block h-4 w-14 rounded-full ${t.acento}`} />
          </div>
          <span className={`h-16 rounded-lg ${t.imagem}`} />
        </div>
      )}
      {variante === 1 && (
        <div className="flex flex-col items-center px-3 pt-3">
          <span className={`size-9 rounded-full ${t.imagem} ring-2 ring-current/10`} />
          {[0, 1, 2].map((k) => <span key={k} className={`mt-1.5 block h-3.5 w-36 rounded-full ${k === 0 ? t.acento : t.linha}`} />)}
        </div>
      )}
      {variante === 2 && (
        <div className="px-3 pt-3">
          <span className={`block h-2.5 w-2/3 rounded-full ${t.linha}`} />
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((k) => <span key={k} className={`h-10 rounded-md ${k === 1 ? t.acento : t.imagem}`} />)}
          </div>
        </div>
      )}
      {/* rótulo */}
      <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[11px] font-medium">
        <span>{NICHOS[i % NICHOS.length]}</span>
        <span className="rounded-full px-1.5 py-px text-[9px] tracking-wider uppercase opacity-70 ring-1 ring-current/30">exemplo</span>
      </div>
    </div>
  );
}

function Column({ shift, reverse, speed }: { shift: number; reverse?: boolean; speed: number }) {
  const ids = Array.from({ length: 10 }, (_, k) => (k + shift) % 10);
  return (
    <div className="h3-col flex flex-col gap-5" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}>
      {[...ids, ...ids].map((id, k) => <Cartao key={k} i={id + shift * 3} />)}
    </div>
  );
}

export default function HeroParede3d({
  title = "Um portfólio que se mostra sozinho",
  subtitle = "Projetos em movimento constante, em uma parede de cores que nunca para.",
  cta = "Ver projetos",
  href = "#",
}: HeroParede3dProps) {
  // Sempre começa em movimento (decisão de design), inclusive com "reduzir movimento"
  // ligado no sistema. O botão permite pausar a qualquer momento.
  const [rodando, setRodando] = useState(true);

  return (
    <section id="portfolio" className="scroll-mt-20 px-3 pb-24 md:px-5 md:pb-32">
      <style>{`
        @keyframes h3-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        .h3-col { animation: h3-up 40s linear infinite; will-change: transform; }
        .h3-palco:hover .h3-col, .h3-palco[data-pausado] .h3-col { animation-play-state: paused; }
      `}</style>
      <div data-pausado={rodando ? undefined : ""} className="h3-palco relative isolate mx-auto flex min-h-[640px] max-w-[1400px] items-center justify-center overflow-hidden rounded-[28px] bg-tinta px-5 text-osso shadow-funda ring-1 ring-tinta/10 md:min-h-[720px]">
        <div aria-hidden className="absolute inset-0 flex items-center justify-center overflow-hidden [perspective:1200px]">
          <div className="flex shrink-0 gap-5 opacity-90" style={{ transform: "rotateX(48deg) rotateZ(-38deg) scale(1.15)", height: 1400 }}>
            <Column shift={0} speed={46} />
            <div className="-mt-40">
              <Column shift={3} reverse speed={52} />
            </div>
            <Column shift={6} speed={44} />
            <div className="-mt-56">
              <Column shift={8} reverse speed={56} />
            </div>
            <Column shift={1} speed={48} />
          </div>
        </div>
        {/* escurece a parede por igual (sem degradê) e dá profundidade nas bordas */}
        <div aria-hidden className="absolute inset-0 bg-tinta/35 shadow-[inset_0_0_140px_40px_rgba(20,24,29,.9)]" />

        <div className="relative z-10 flex max-w-2xl flex-col items-center rounded-[24px] bg-tinta/85 px-6 py-10 text-center shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] ring-1 ring-osso/10 backdrop-blur-md md:px-12 md:py-12">
          <p className="mb-4 text-[13px] font-medium tracking-[0.14em] text-musgo-claro uppercase">Portfólio</p>
          <h2 className="text-[clamp(2rem,5vw,2.75rem)] leading-[1.05] font-semibold tracking-tight">{title}</h2>
          <p className="mt-5 max-w-xl text-osso/75">{subtitle}</p>
          <a
            href={href}
            className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-musgo-claro pr-2 pl-6 text-[16px] font-medium text-tinta shadow-[0_14px_28px_-14px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-osso"
          >
            {cta}
            <span className="grid size-8 place-items-center rounded-full bg-tinta text-musgo-claro transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setRodando((r) => !r)}
          aria-pressed={!rodando}
          className="absolute right-4 bottom-4 z-10 inline-flex h-10 items-center gap-2 rounded-full bg-tinta/80 px-4 text-[13px] font-medium text-osso/85 shadow-[0_10px_24px_-10px_rgba(0,0,0,.8)] ring-1 ring-osso/15 backdrop-blur-md transition hover:bg-tinta hover:text-osso"
        >
          <span aria-hidden className="text-musgo-claro">{rodando ? "❚❚" : "▶"}</span>
          {rodando ? "Pausar" : "Animar"}
        </button>
      </div>
    </section>
  );
}
