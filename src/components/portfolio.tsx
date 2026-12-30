import { useEffect, useRef, useState } from "react";
import BordaViva from "@/components/integra/borda-viva";

type Tema = { fundo: string; suave: string; acento: string; noAcento: string; imagem: string };

type Projeto = {
  nome: string;
  frase: string;
  tema: Tema;
  modelo: "foto" | "retrato" | "lista" | "bio";
  /** Sites que abrem: foto da página em /public (440x560) e endereço. */
  imagem?: string;
  link?: string;
};

const CLARO: Tema = { fundo: "bg-osso text-tinta", suave: "bg-tinta/12", acento: "bg-musgo", noAcento: "text-osso", imagem: "bg-musgo-claro" };
const PEDRA: Tema = { fundo: "bg-pedra text-tinta", suave: "bg-tinta/12", acento: "bg-tinta", noAcento: "text-osso", imagem: "bg-ardosia" };
const MUSGO: Tema = { fundo: "bg-musgo text-osso", suave: "bg-osso/25", acento: "bg-osso", noAcento: "text-tinta", imagem: "bg-musgo-claro" };
const ARDOSIA: Tema = { fundo: "bg-ardosia text-osso", suave: "bg-osso/20", acento: "bg-musgo-claro", noAcento: "text-tinta", imagem: "bg-pedra" };

/** As demonstrações ficam em public/demonstracoes, com nomes fictícios. Site real só entra com autorização: Nicholas Cason e Caroline Macedo (12/2026). O da Caroline já está no ar e abre em outra aba. */
const PROJETOS: Projeto[] = [
  { nome: "Fisioterapia em casa", frase: "", tema: CLARO, modelo: "foto", imagem: "/portfolio/caroline-macedo.webp", link: "https://carolinemacedo.com.br/" },
  { nome: "Psicologia", frase: "", tema: CLARO, modelo: "foto", imagem: "/demonstracoes/psicologia/capa.webp", link: "/demonstracoes/psicologia/" },
  { nome: "Odontopediatria", frase: "", tema: CLARO, modelo: "foto", imagem: "/demonstracoes/odontopediatria/capa.webp", link: "/demonstracoes/odontopediatria/" },
  { nome: "Fisioterapia", frase: "", tema: CLARO, modelo: "foto", imagem: "/demonstracoes/fisioterapia/capa.webp", link: "/demonstracoes/fisioterapia/" },
  { nome: "Enfermagem em casa", frase: "", tema: CLARO, modelo: "foto", imagem: "/demonstracoes/enfermagem/capa.webp", link: "/demonstracoes/enfermagem/" },
  { nome: "Link na bio", frase: "Seus contatos em um lugar só.", tema: ARDOSIA, modelo: "bio" },
  { nome: "Medicina", frase: "Consulta com hora marcada e tempo de conversa.", tema: CLARO, modelo: "retrato" },
  { nome: "Nutrição", frase: "Alimentação que cabe na sua rotina.", tema: MUSGO, modelo: "foto" },
  { nome: "Fonoaudiologia", frase: "Voz, fala e escuta, com calma.", tema: PEDRA, modelo: "lista" },
];
const externo = (link: string) => link.startsWith("https://");
const abrir = (link: string) => {
  if (externo(link)) window.open(link, "_blank", "noopener");
  else window.location.href = link;
};
const ABERTOS = PROJETOS.filter((p) => p.link);
const TOTAL = PROJETOS.length;
const PASSO = 360 / TOTAL;

function Miniatura({ p }: { p: Projeto }) {
  const t = p.tema;
  if (p.imagem) return <img src={p.imagem} alt="" draggable={false} loading="lazy" className="size-full object-cover object-top" />;
  const botao = <span className={`inline-flex h-7 w-fit items-center rounded-full px-3.5 text-[12px] font-medium ${t.acento} ${t.noAcento}`}>Agendar</span>;
  const titulo = <p className="text-[21px] leading-[1.12] font-semibold tracking-[-.02em] text-balance md:text-[27px]">{p.frase}</p>;
  return (
    <div className={`flex size-full flex-col p-5 md:p-6 ${t.fundo}`}>
      {p.modelo !== "bio" && (
        <div className="mb-5 flex items-center gap-2 md:mb-7">
          <span className={`size-4 rounded-full ${t.acento}`} />
          <span className={`ml-auto h-1.5 w-7 rounded-full ${t.suave}`} />
          <span className={`h-1.5 w-7 rounded-full ${t.suave}`} />
        </div>
      )}
      {p.modelo === "foto" && (
        <>
          {titulo}
          <span className="mt-4">{botao}</span>
          <span className={`relative -mx-5 mt-auto -mb-5 block h-[42%] overflow-hidden md:-mx-6 md:-mb-6 ${t.imagem}`}>
            <span className={`absolute -bottom-1/2 left-[12%] aspect-square w-3/5 rounded-full ${t.acento} opacity-80`} />
          </span>
        </>
      )}
      {p.modelo === "retrato" && (
        <>
          <span className={`relative mb-5 block h-[40%] w-[62%] overflow-hidden rounded-t-full ${t.imagem}`}>
            <span className={`absolute top-[24%] left-1/2 aspect-square w-[34%] -translate-x-1/2 rounded-full ${t.fundo}`} />
            <span className={`absolute top-[66%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full ${t.fundo}`} />
          </span>
          {titulo}
          <span className="mt-auto">{botao}</span>
        </>
      )}
      {p.modelo === "lista" && (
        <>
          {titulo}
          <div className="mt-auto space-y-2">
            {["Primeira consulta", "Atendimentos", "Como chegar"].map((l, k) => (
              <span key={l} className={`flex h-9 items-center rounded-lg px-3 text-[13px] md:h-11 ${k === 0 ? `${t.acento} ${t.noAcento}` : t.suave}`}>{l}</span>
            ))}
          </div>
        </>
      )}
      {p.modelo === "bio" && (
        <div className="flex h-full flex-col items-center text-center">
          <span className={`mt-1 mb-4 size-14 shrink-0 rounded-full md:size-[72px] ${t.imagem}`} />
          {titulo}
          <div className="mt-auto w-full space-y-2">
            {["Agendar", "Endereço", "Dúvidas"].map((l, k) => (
              <span key={l} className={`flex h-9 items-center justify-center rounded-full text-[13px] md:h-10 ${k === 0 ? `${t.acento} ${t.noAcento}` : t.suave}`}>{l}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const Seta = ({ lado }: { lado: "esq" | "dir" }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-3">
    <path d={lado === "esq" ? "M16 3 7 12l9 9" : "m8 3 9 9-9 9"} />
  </svg>
);

/**
 * Carrossel em roda: os cards giram sozinhos, param com o mouse em cima e podem ser arrastados.
 * Sempre começa em movimento (decisão de design); o botão Pausar atende quem prefere parado.
 */
export default function Portfolio() {
  const palco = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const st = useRef({ ang: 0, alvo: null as number | null, espera: 0, mouse: false, arrasto: null as null | { x: number; ang: number; andou: boolean }, visivel: false, rodando: true });
  const [frente, setFrente] = useState(0);
  const [rodando, setRodando] = useState(true);

  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    const s = st.current;
    let raf = 0, antes = 0, raio = 0, atual = 0;

    const pintar = () => {
      cards.current.forEach((c, i) => {
        if (!c) return;
        const a = ((i * PASSO + s.ang) * Math.PI) / 180;
        const perto = (Math.cos(a) + 1) / 2;
        c.style.transform = `translate3d(${(Math.sin(a) * raio).toFixed(1)}px,0,${((Math.cos(a) - 1) * raio).toFixed(1)}px) rotateY(${(Math.sin(a) * 42).toFixed(2)}deg)`;
        c.style.opacity = Math.min(1, Math.max(0, (perto - 0.16) / 0.3)).toFixed(3); // os de trás somem
        c.style.zIndex = String(Math.round(perto * 100));
        (c.lastElementChild as HTMLElement).style.opacity = ((1 - perto) * 0.82).toFixed(3);
      });
      const f = (((Math.round(-s.ang / PASSO) % TOTAL) + TOTAL) % TOTAL);
      if (f !== atual) setFrente((atual = f));
    };
    const quadro = (agora: number) => {
      const dt = Math.min(50, agora - antes);
      antes = agora;
      if (s.alvo !== null) {
        s.ang += (s.alvo - s.ang) * (1 - Math.exp(-dt / 130));
        if (Math.abs(s.alvo - s.ang) < 0.05) { s.ang = s.alvo; s.alvo = null; s.espera = agora + 2200; }
      } else if (s.rodando && !s.mouse && !s.arrasto && agora > s.espera) s.ang -= dt * 0.011;
      pintar();
      raf = s.visivel ? requestAnimationFrame(quadro) : 0;
    };
    const medir = () => { raio = Math.min(el.offsetWidth * 0.36, 470); pintar(); };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      s.visivel = e.isIntersecting;
      if (s.visivel && !raf) { antes = performance.now(); raf = requestAnimationFrame(quadro); }
    });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const girar = (n: number) => {
    const s = st.current;
    s.alvo = (Math.round((s.alvo ?? s.ang) / PASSO) - n) * PASSO;
  };
  const trazer = (i: number) => {
    const s = st.current;
    let d = (((-i * PASSO - s.ang) % 360) + 540) % 360 - 180;
    if (d < -180) d += 360;
    s.alvo = s.ang + d;
  };
  const soltar = () => {
    const s = st.current;
    if (s.arrasto?.andou) {
      // completa o giro no sentido do arrasto, mesmo com um gesto curto
      const d = s.ang - s.arrasto.ang;
      s.alvo = Math.round((s.ang + Math.sign(d) * PASSO * 0.35) / PASSO) * PASSO;
    }
    s.arrasto = null;
  };
  const p = PROJETOS[frente];
  const redondo = "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border-[1.5px] border-osso/50 transition-colors duration-300 hover:border-osso hover:bg-osso hover:text-tinta";

  return (
    <section id="portfolio" className="portfolio scroll-mt-20 px-3 pb-24 md:px-5 md:pb-32">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-tinta pt-12 pb-9 text-osso shadow-funda md:pt-16 md:pb-11">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-14">
          <h2 className="text-[34px] leading-[1.08] font-semibold tracking-[-.025em] text-balance md:text-[44px]">Exemplos de site para cada área da saúde.</h2>
          <p className="text-osso/75">Abra um site e navegue como se fosse um paciente. Os de fisioterapia são da Caroline Macedo e do Nicholas Cason, exibidos com autorização. Nos outros, nomes e dados são fictícios.</p>
        </div>

        <div
          ref={palco}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") st.current.mouse = true; }}
          onPointerLeave={() => { st.current.mouse = false; soltar(); }}
          onPointerDown={(e) => { const s = st.current; s.arrasto = { x: e.clientX, ang: s.ang, andou: false }; s.alvo = null; }}
          onPointerMove={(e) => {
            const s = st.current;
            if (!s.arrasto) return;
            const dx = e.clientX - s.arrasto.x;
            if (Math.abs(dx) > 6) s.arrasto.andou = true;
            s.ang = s.arrasto.ang + dx * (e.pointerType === "mouse" ? 0.16 : 0.3);
          }}
          onPointerUp={(e) => {
            const s = st.current;
            const andou = s.arrasto?.andou;
            soltar();
            const i = Number((e.target as HTMLElement).closest<HTMLElement>("[data-card]")?.dataset.card ?? -1);
            if (!andou && i >= 0 && e.button === 0) {
              // o card da frente abre a demonstração; os outros vêm para a frente
              const { link } = PROJETOS[i];
              if (i === frente && link) abrir(link);
              else trazer(i);
            }
          }}
          onPointerCancel={soltar}
          className="relative mt-4 flex h-[420px] cursor-grab touch-pan-y items-center justify-center overflow-hidden select-none [perspective:1300px] active:cursor-grabbing md:mt-6 md:h-[530px]"
        >
          {PROJETOS.map((proj, i) => (
            <div key={proj.nome} ref={(el) => { cards.current[i] = el; }} data-card={i} aria-hidden className="absolute h-[350px] w-[244px] will-change-transform md:h-[440px] md:w-[312px]">
              <div data-frente={i === frente ? "" : undefined} className="cartao-vidro flex size-full flex-col rounded-[26px] p-2.5 md:p-3">
                <div className="min-h-0 flex-1 overflow-hidden rounded-[17px]"><Miniatura p={proj} /></div>
                <div className="flex items-baseline justify-between px-2 pt-2.5 pb-1 md:pt-3">
                  <span className="text-[16px] font-semibold tracking-[-.015em] whitespace-nowrap md:text-[19px]">{proj.nome}</span>
                  <span className="text-[13px] text-osso/80 md:text-[14px]">{proj.link ? "Abrir" : "Exemplo"}</span>
                </div>
              </div>
              {i === frente && <BordaViva cor="#9DB8A6" raio={26} tremor={6} parada={!rodando} />}
              <span className="absolute inset-0 rounded-[26px] bg-tinta" />
            </div>
          ))}
        </div>

        <div className="mx-auto flex max-w-[420px] items-center justify-between gap-4 px-5">
          <button type="button" onClick={() => girar(-1)} aria-label="Modelo anterior" className={redondo}><Seta lado="esq" /></button>
          <div className="flex items-center gap-6 text-[16px]">
            <button
              type="button"
              onClick={() => { st.current.rodando = !rodando; setRodando(!rodando); }}
              className="min-h-11 cursor-pointer text-osso/75 transition-colors hover:text-osso"
            >
              {rodando ? "Pausar giro" : "Voltar a girar"}
            </button>
          </div>
          <button type="button" onClick={() => girar(1)} aria-label="Próximo modelo" className={redondo}><Seta lado="dir" /></button>
        </div>
        <div className="mx-auto mt-9 max-w-6xl px-5 md:mt-11">
          <h3 className="text-[20px] font-semibold tracking-[-.015em]">Sites para abrir</h3>
          <ul className="mt-4 grid border-t border-osso/20 md:grid-cols-2 md:gap-x-10 md:border-0 xl:grid-cols-[1.25fr_1fr_1.05fr_1fr_1.25fr] xl:gap-x-6">
            {ABERTOS.map((d) => (
              <li key={d.nome} className="border-b border-osso/20 md:border-t md:border-b-0">
                <a href={d.link} {...(externo(d.link!) && { target: "_blank", rel: "noopener" })} className="group flex min-h-14 items-center justify-between gap-4 transition-colors duration-300 hover:text-musgo-claro">
                  <span>{d.nome}{externo(d.link!) && <span className="sr-only"> (abre em outra aba)</span>}</span>
                  <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-musgo-claro stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1"><path d="m8 3 9 9-9 9" /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {!rodando && <p role="status" className="sr-only">{p.nome}</p>}
      </div>
    </section>
  );
}
