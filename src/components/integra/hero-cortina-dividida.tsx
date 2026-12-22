"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Reveal from "@/components/reveal";

/**
 * Hero Cortina Dividida — Integra Sites, versão Kova.
 * À esquerda da linha: ideias soltas, embaralhadas. À direita: as mesmas ideias
 * organizadas em um site pronto. Cada peça se encaixa quando a linha passa por ela.
 * A linha segue o cursor (ou o dedo) com inércia; tudo é atualizado por rAF, sem re-render.
 */

type Piece = {
  /** posição final dentro da maquete, em % */
  x: number; y: number; w: number; h: number;
  /** a mesma posição (x, y, w, h) na maquete vertical do celular */
  box: [number, number, number, number];
  /** posição "bagunçada", em fração do palco (centro da peça) */
  cx: number; cy: number; r: number;
  /** posição "bagunçada" no celular, quando precisa ser outra */
  m?: [number, number];
  messy: ReactNode;
  clean: ReactNode;
};

const note = "rounded-[3px] px-2.5 py-1.5 font-mao text-[15px] leading-[1.05] sm:px-3 sm:py-2 sm:text-[19px] text-tinta shadow-[0_14px_28px_-10px_rgba(0,0,0,.7),0_2px_4px_rgba(0,0,0,.25)]";
const chalk = "font-mao text-[16px] leading-[1.05] text-osso/80 sm:text-[20px]";
const Tape = () => <span aria-hidden className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-[-4deg] bg-osso/50 shadow-sm" />;

const PIECES: Piece[] = [
  { x: 4, y: 10, w: 24, h: 6, box: [5, 8.5, 52, 6.5], cx: 0.23, cy: 0.12, r: -8, m: [0.27, 0.27],
    messy: <div className={`${note} relative bg-pedra`}><Tape />logo?? algo com folha</div>,
    clean: <div className="flex h-full items-center gap-[calc(var(--u)*1)] text-[calc(var(--u)*1.8)] font-semibold whitespace-nowrap text-tinta"><span className="aspect-square h-[80%] rounded-full bg-musgo" />Nome Sobrenome</div> },
  { x: 46, y: 10.5, w: 32, h: 5, box: [5, 17.5, 90, 4], cx: 0.51, cy: 0.1, r: 5, m: [0.76, 0.285],
    messy: <div className={`${chalk} border border-dashed border-osso/30 px-3 py-1.5`}>menu: sobre, atendimentos, contato…</div>,
    clean: <div className="flex h-full items-center gap-[calc(var(--u)*2.2)] text-[calc(var(--u)*1.5)] text-ardosia sm:justify-end"><span>Sobre</span><span>Atendimentos</span><span>Contato</span></div> },
  { x: 81, y: 9.5, w: 15, h: 7, box: [66, 8.5, 29, 7], cx: 0.47, cy: 0.33, r: -10, m: [0.3, 0.35],
    messy: <div className={`${note} bg-musgo-claro`}>botão do whats!!</div>,
    clean: <div className="grid h-full place-items-center rounded-full bg-musgo text-[calc(var(--u)*1.5)] font-medium text-osso">Agendar</div> },
  { x: 4, y: 24, w: 51, h: 19, box: [5, 24.5, 90, 15], cx: 0.16, cy: 0.47, r: 4, m: [0.25, 0.455],
    messy: <div className={`${note} relative max-w-[210px] bg-osso`}><Tape /><s className="decoration-ardosia/60">resultado garantido</s><br />frase principal: falar de cuidado</div>,
    clean: <p className="text-[calc(var(--u)*2.8)] leading-[1.08] sm:text-[calc(var(--u)*3.7)] font-semibold tracking-tight text-tinta">Fisioterapia com hora marcada e tempo para ouvir você.</p> },
  { x: 4, y: 46, w: 46, h: 8, box: [5, 41, 53, 12], cx: 0.1, cy: 0.63, r: -6, m: [0.27, 0.575],
    messy: <div className={chalk}>explicar online<br />+ presencial</div>,
    clean: <p className="text-[calc(var(--u)*1.65)] leading-snug text-ardosia">Atendimento presencial em Jundiaí e online, por vídeo.</p> },
  { x: 4, y: 57, w: 27, h: 9, box: [5, 54, 53, 8], cx: 0.34, cy: 0.64, r: 9,
    messy: <div className={`${note} bg-pedra`}>agendar → link direto</div>,
    clean: <div className="flex h-full items-center justify-center rounded-full bg-tinta text-[calc(var(--u)*1.65)] font-medium text-osso">Agendar pelo WhatsApp</div> },
  { x: 62, y: 21, w: 34, h: 46, box: [63, 41, 32, 21], cx: 0.44, cy: 0.83, r: -5, m: [0.27, 0.82],
    messy: <div className="bg-osso p-2 pb-7 shadow-[0_18px_34px_-12px_rgba(0,0,0,.8)]"><div className="grid h-20 w-28 place-items-center bg-ardosia font-mao text-[18px] text-osso/70">foto?</div><span className="absolute bottom-1.5 left-3 font-mao text-[16px] text-tinta">do consultório</span></div>,
    clean: (
      <div className="relative h-full overflow-hidden rounded-[calc(var(--u)*1.4)] bg-pedra">
        {/* espaço do retrato do profissional */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
          <path d="M10 100c0-26 17-39 40-39s40 13 40 39z" className="fill-musgo-claro" />
          <circle cx="50" cy="38" r="18" className="fill-musgo" />
        </svg>
        <span className="absolute inset-x-0 bottom-[5%] text-center text-[calc(var(--u)*1.35)] font-medium text-tinta">Sua foto</span>
      </div>
    ) },
  ...([["Online", "Por vídeo, de onde você estiver."], ["Presencial", "No consultório, com hora marcada."], ["Horários", "Segunda a sexta, das 8h às 18h."]] as const).map(([t, d], i): Piece => ({
    x: 4 + i * 31.5, y: 74, w: 29, h: 20, box: [5, 66 + i * 10.3, 90, 9],
    cx: [0.05, 0.37, 0.41][i], cy: [0.88, 0.75, 0.53][i], r: [12, -12, 7][i],
    m: ([[0.27, 0.95], [0.45, 0.72], [0.76, 0.545]] as [number, number][])[i],
    messy: <div className={`${note} ${i === 1 ? "bg-musgo-claro" : "bg-pedra"}`}>{["online?", "presencial", "horários ???"][i]}</div>,
    clean: (
      <div className="flex h-full items-center gap-[calc(var(--u)*1.2)] border-t border-tinta/15 text-[calc(var(--u)*1.45)] leading-snug text-ardosia sm:flex-col sm:items-start sm:gap-[0.6cqw] sm:pt-[1.6cqw]">
        <span className="w-[26%] shrink-0 text-[calc(var(--u)*1.7)] font-semibold text-tinta sm:w-auto">{t}</span>
        {d}
      </div>
    ),
  })),
];

/* dúvidas espalhadas pelo quadro inteiro; mx/my é a posição no celular (sem ela, a ideia só aparece em telas maiores) */
type Ideia = { t: string; x: number; y: number; r: number; tipo: keyof typeof ESTILO; mx?: number; my?: number; larga?: boolean };
const ESTILO = {
  grande: "font-mao text-[23px] leading-[1.05] text-osso sm:!max-w-[230px] sm:text-[27px] lg:!max-w-[320px] lg:text-[37px]",
  giz: chalk,
  caixa: `${chalk} border border-dashed border-osso/30 px-3 py-1.5`,
  papel: `${note} bg-pedra`,
  verde: `${note} bg-musgo-claro`,
  fita: `${note} bg-osso`,
};
const IDEIAS: Ideia[] = [
  { t: "será que meu conselho permite isso na internet?", x: 3, y: 21, r: -3, tipo: "grande", mx: 5, my: 10 },
  { t: "foto de jaleco?", x: 26.5, y: 42, r: 5, tipo: "giz", larga: true },
  { t: "quem me ajuda com isso?", x: 3, y: 35.5, r: 3, tipo: "giz", larga: true },
  { t: "e o RQE?", x: 48.5, y: 53, r: -8, tipo: "giz" },
  { t: "texto curto ou longo?", x: 12, y: 93, r: -2, tipo: "giz", larga: true },
  { t: "pode colocar preço??", x: 58, y: 7, r: -5, tipo: "papel", mx: 55, my: 9 },
  { t: "site ou só Instagram?", x: 73, y: 5, r: 3, tipo: "giz", larga: true },
  { t: "posso postar antes e depois?", x: 83, y: 12, r: 6, tipo: "verde", mx: 56, my: 39 },
  { t: "quem escreve os textos??", x: 57, y: 23, r: 4, tipo: "caixa", larga: true },
  { t: "depoimento de paciente pode?", x: 73, y: 20, r: -4, tipo: "fita", mx: 56, my: 62 },
  { t: "LGPD???", x: 89, y: 33, r: -9, tipo: "grande", larga: true },
  { t: "telefone antigo no Google!!", x: 54, y: 38, r: -6, tipo: "papel", larga: true },
  { t: "posso escrever “especialista”?", x: 70, y: 38, r: 3, tipo: "grande" },
  { t: "aceita convênio? avisar", x: 85, y: 50, r: 7, tipo: "papel", mx: 57, my: 78 },
  { t: "anúncio pode?", x: 56, y: 57, r: 6, tipo: "giz", larga: true },
  { t: "o link da bio tá uma bagunça", x: 67.5, y: 56, r: -6, tipo: "verde" },
  { t: "teleconsulta: como explicar?", x: 84, y: 66, r: -3, tipo: "giz", larga: true },
  { t: "ninguém acha o endereço", x: 54, y: 70, r: 5, tipo: "fita" },
  { t: "ver o site da colega", x: 71, y: 73, r: -4, tipo: "caixa", larga: true },
  { t: "domingo eu vejo isso", x: 85, y: 81, r: 8, tipo: "fita", mx: 56, my: 88 },
  { t: "qual domínio? .com.br?", x: 54, y: 87, r: -4, tipo: "giz", larga: true },
  { t: "quantas páginas precisa?", x: 29, y: 30.5, r: 3, tipo: "caixa", larga: true },
  { t: "paciente só me acha por indicação", x: 37, y: 41, r: -5, tipo: "papel", larga: true },
  { t: "e se eu mudar de clínica?", x: 42, y: 66, r: 4, tipo: "giz", larga: true },
  { t: "colocar minha formação", x: 17, y: 60, r: 5, tipo: "verde", larga: true },
  { t: "por onde eu começo??", x: 9, y: 79, r: -4, tipo: "grande", mx: 9, my: 79 },
  { t: "sala 12 ou 14?", x: 27, y: 73, r: -7, tipo: "giz", larga: true },
  { t: "precisa de termo pra foto?", x: 41, y: 24, r: -3, tipo: "giz", larga: true },
  { t: "avisar do estacionamento", x: 69, y: 87, r: 4, tipo: "papel" },
];

/* rabiscos e anotações que só existem no lado "antes" */
function Bagunca() {
  return (
    <>
      <svg aria-hidden viewBox="0 0 120 60" className="absolute top-[7%] left-[3%] hidden w-[110px] sm:block fill-none stroke-osso/35" strokeWidth="2"><path d="M4 40c12-30 26-34 30-10s-18 20-8 0 30-26 40-6-6 22 6 10 20-26 40-20" /></svg>
      <svg aria-hidden viewBox="0 0 100 60" className="absolute top-[34%] left-[38%] hidden w-[90px] sm:block fill-none stroke-musgo-claro/60" strokeWidth="2"><path d="M4 50C30 10 60 6 88 18" /><path d="M76 8l12 10-14 6" /></svg>
      <p aria-hidden className={`${chalk} absolute top-[50%] left-[32%] hidden text-[46px] sm:block opacity-40`}>???</p>
      <p aria-hidden className={`${chalk} absolute right-[58%] bottom-[5%] hidden sm:block opacity-60`}>onde vai o CRM?</p>
      <div aria-hidden className="absolute bottom-[26%] left-[4%] flex items-center gap-1.5">
        {["bg-musgo", "bg-pedra", "bg-ardosia", "bg-musgo-claro"].map((c) => <span key={c} className={`size-5 rounded-full ${c} shadow-[0_4px_10px_-2px_rgba(0,0,0,.6)]`} />)}
        <span className={`${chalk} ml-1 hidden text-[17px] opacity-70 sm:inline`}>cores: verde? cinza?</span>
      </div>
      {IDEIAS.map(({ t, x, y, r, tipo, mx, my, larga }) => (
        <p
          key={t}
          aria-hidden
          className={`absolute top-(--my) left-(--mx) w-max max-w-[150px] rotate-(--r) sm:top-(--y) sm:left-(--x) sm:max-w-[215px] ${larga ? "hidden lg:block" : mx === undefined ? "hidden sm:block" : ""} ${ESTILO[tipo]}`}
          style={{ ["--x" as string]: `${x}%`, ["--y" as string]: `${y}%`, ["--mx" as string]: `${mx}%`, ["--my" as string]: `${my}%`, ["--r" as string]: `${r}deg` }}
        >
          {tipo === "fita" && <Tape />}
          {t}
        </p>
      ))}
    </>
  );
}

/** lugar da maquete no palco: vertical no celular, à direita em telas grandes */
const MAQUETE = "absolute top-1/2 left-1/2 aspect-[3/4] w-[min(90%,calc(78vh*.58))] -translate-x-1/2 -translate-y-[47%] sm:aspect-[16/10] sm:w-[min(88%,900px,calc(min(78vh,720px)*1.3))] sm:-translate-y-1/2 lg:right-[2.5%] lg:left-auto lg:w-[min(61%,900px,calc(min(78vh,720px)*1.3))] lg:translate-x-0";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);

export default function HeroCortinaDividida() {
  const ref = useRef<HTMLDivElement>(null);
  const mockRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const pieceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const st = useRef({ pos: 0.86, target: 0.86, touched: false, raf: 0 });
  const kickRef = useRef<() => void>(() => {});
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = ref.current, mock = mockRef.current;
    if (!stage || !mock) return;
    const s = st.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, M = { l: 0, t: 0, w: 0, h: 0 };

    const measure = () => {
      const a = stage.getBoundingClientRect(), b = mock.getBoundingClientRect();
      W = a.width; H = a.height; M = { l: b.left - a.left, t: b.top - a.top, w: b.width, h: b.height };
    };

    const paint = () => {
      stage.style.setProperty("--pos", `${(s.pos * 100).toFixed(2)}%`);
      if (rangeRef.current) rangeRef.current.value = String(Math.round(s.pos * 100));
      const lineX = s.pos * W, band = Math.max(160, W * 0.22);
      PIECES.forEach((p, i) => {
        const el = pieceRefs.current[i];
        if (!el) return;
        const [x, y, w, h] = W < 640 ? p.box : [p.x, p.y, p.w, p.h];
        const tx = M.l + ((x + w / 2) / 100) * M.w, ty = M.t + ((y + h / 2) / 100) * M.h;
        const k = ease(clamp((tx - lineX) / band + 0.5));
        const u = 1 - k;
        // mantém a anotação inteira dentro do palco, mesmo em telas estreitas
        const [cx, cy] = (W < 640 && p.m) || [p.cx, p.cy];
        const mx = clamp(cx * W, Math.min(95, W / 2), Math.max(W - 95, W / 2));
        const dx = (mx - tx) * u, dy = (cy * H - ty) * u;
        el.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) rotate(${(p.r * u).toFixed(2)}deg)`;
        el.style.zIndex = String(k > 0.5 ? 1 : 2);
        (el.children[0] as HTMLElement).style.opacity = clamp(1 - k * 1.8).toFixed(3);
        (el.children[1] as HTMLElement).style.opacity = clamp((k - 0.35) / 0.55).toFixed(3);
      });
    };

    const loop = () => {
      s.raf = 0;
      const d = s.target - s.pos;
      s.pos = Math.abs(d) < 0.0005 || reduce ? s.target : s.pos + d * 0.12;
      paint();
      if (s.pos !== s.target) s.raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!s.raf) s.raf = requestAnimationFrame(loop); };
    kickRef.current = kick;

    const ro = new ResizeObserver(() => { measure(); paint(); });
    ro.observe(stage);
    measure(); paint();
    mock.style.opacity = "1";

    // demonstração inicial: mostra as ideias, a linha passa sozinha e para com o site à vista
    const repouso = W < 960 ? 0.05 : 0.36;
    const timers = reduce ? [] : [setTimeout(() => { if (!s.touched) { s.target = repouso; kick(); } }, 1300)];
    if (reduce) { s.pos = s.target = repouso; paint(); }

    return () => { ro.disconnect(); timers.forEach(clearTimeout); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, []);

  function setTarget(v: number) {
    const s = st.current;
    if (!s.touched && ringRef.current) ringRef.current.style.display = "none";
    s.touched = true;
    s.target = clamp(v, 0.02, 0.98);
    kickRef.current();
  }

  function move(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setTarget((e.clientX - r.left) / r.width);
  }

  return (
    <section className="relative bg-osso">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 pt-14 pb-10 md:grid-cols-[1.35fr_1fr] md:items-end md:pt-20 md:pb-12">
        <div>
          <h1 className="max-w-[15ch] animate-subir text-[clamp(2.1rem,6vw,2.75rem)] leading-[1.05] font-semibold tracking-tight text-tinta [animation-delay:.1s]">
            Criamos sites para profissionais{" "}
            <span className="relative inline-block whitespace-nowrap">
              da saúde.
              <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-[0.18em] left-0 h-[0.32em] w-full overflow-visible">
                <path d="M3 11C60 5 130 3 200 6s80 4 97 1" pathLength={1} fill="none" strokeWidth="5" strokeLinecap="round" className="animate-tracar stroke-musgo-claro" style={{ strokeDasharray: 1 }} />
              </svg>
            </span>
          </h1>
        </div>
        <div className="animate-subir md:pb-1 [animation-delay:.25s]">
          <p className="text-ardosia">Você conta como é o seu trabalho. A gente escreve, monta e entrega o site pronto, seguindo as regras do seu conselho.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#portfolio" className="botao botao-musgo h-[54px] px-7">Ver exemplos</a>
            <a href="#como-funciona" className="link-traco font-medium">Como funciona</a>
          </div>
        </div>
      </div>

      <Reveal className="px-3 pb-16 md:px-5 md:pb-24" delay={150}>
        <div
          ref={ref}
          onPointerMove={move}
          onPointerDown={move}
          style={{ ["--pos" as string]: "86%" }}
          className="relative isolate mx-auto h-[min(78vh,720px)] min-h-[540px] max-w-[1400px] cursor-ew-resize touch-pan-y overflow-hidden rounded-[28px] bg-tinta shadow-[0_40px_80px_-40px_rgba(20,24,29,.65),0_12px_24px_-12px_rgba(20,24,29,.25)] ring-1 ring-tinta/10 select-none"
        >
          {/* Antes: quadro de ideias */}
          <div className="absolute inset-0 bg-tinta" style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}>
            <div aria-hidden className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(rgba(157,184,166,.22) 1px, transparent 1.4px)", backgroundSize: "22px 22px" }} />
            <div aria-hidden className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,.55)]" />
            <Bagunca />
            <p className="absolute top-5 left-5 rounded-full bg-osso/10 px-3.5 py-1 text-[15px] font-medium text-osso ring-1 ring-osso/15 backdrop-blur-sm">Antes: suas ideias</p>
          </div>

          {/* Depois: estrutura */}
          <div className="absolute inset-0 bg-pedra" style={{ clipPath: "inset(0 0 0 var(--pos))" }}>
            <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(20,24,29,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,24,29,.05) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
            {/* link na bio: aparece à esquerda do site em telas grandes */}
            <div aria-hidden className="absolute top-1/2 left-[19%] hidden w-[230px] -translate-x-1/2 -translate-y-1/2 lg:block">
              <div className="flex h-[430px] flex-col items-center rounded-[34px] border-[7px] border-tinta bg-osso px-5 pt-9 text-center shadow-funda">
                <svg viewBox="0 0 100 100" className="size-[74px] rounded-full bg-pedra"><path d="M10 100c0-26 17-39 40-39s40 13 40 39z" className="fill-musgo-claro" /><circle cx="50" cy="38" r="18" className="fill-musgo" /></svg>
                <p className="mt-3 text-[17px] leading-tight font-semibold">Nome Sobrenome</p>
                <p className="mt-1 text-[14px] leading-tight text-ardosia">Fisioterapeuta</p>
                <div className="mt-6 grid w-full gap-2.5 text-[14px] font-medium">
                  {["Agendar pelo WhatsApp", "Como chegar", "Conhecer o site"].map((t, i) => <span key={t} className={`grid h-11 place-items-center rounded-full ${i ? "ring-1 ring-tinta/25" : "bg-musgo text-osso"}`}>{t}</span>)}
                </div>
              </div>
              <p className="mt-4 text-center text-[16px] font-medium text-ardosia">Link na bio</p>
            </div>
            <div className={`${MAQUETE} overflow-hidden rounded-[14px] bg-osso shadow-[0_50px_90px_-40px_rgba(20,24,29,.7),0_0_0_1px_rgba(20,24,29,.08)]`}>
              <div className="flex h-[6%] items-center gap-[0.8%] border-b border-pedra px-[1.6%]">
                {[0, 1, 2].map((i) => <span key={i} className="aspect-square h-[34%] rounded-full bg-pedra ring-1 ring-tinta/10" />)}
                <span className="mx-auto flex h-[66%] items-center rounded-full bg-pedra px-4 text-[11px] leading-none text-ardosia sm:px-8 sm:text-[13px]">www.seunome.com.br</span>
              </div>
            </div>
            <p className="absolute top-5 right-5 rounded-full bg-osso px-3.5 py-1 text-[15px] font-medium text-musgo shadow-suave">Depois: seu site</p>
          </div>

          {/* Peças: se encaixam quando a linha passa. Ficam invisíveis no HTML até o efeito acima colocar cada uma no lugar. */}
          <div ref={mockRef} aria-hidden className={`maquete pointer-events-none ${MAQUETE} [container-type:inline-size] transition-opacity duration-300`} style={{ opacity: 0 }}>
            {PIECES.map((p, i) => (
              <div
                key={i}
                ref={(el) => { pieceRefs.current[i] = el; }}
                className="absolute top-(--by) left-(--bx) h-(--bh) w-(--bw) will-change-transform sm:top-(--y) sm:left-(--x) sm:h-(--h) sm:w-(--w)"
                style={Object.fromEntries([["x", p.x], ["y", p.y], ["w", p.w], ["h", p.h], ["bx", p.box[0]], ["by", p.box[1]], ["bw", p.box[2]], ["bh", p.box[3]]].map(([k, v]) => [`--${k}`, `${v}%`]))}
              >
                <div className="absolute top-1/2 left-1/2 w-max max-w-[150px] -translate-x-1/2 sm:max-w-[220px] -translate-y-1/2">{p.messy}</div>
                <div className="absolute inset-0">{p.clean}</div>
              </div>
            ))}
          </div>

          {/* Linha e alça */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-musgo-claro shadow-[0_0_0_1px_rgba(20,24,29,.25)]" style={{ left: "var(--pos)" }}>
            <span className="absolute top-[91%] left-1/2 grid size-12 -translate-x-1/2 sm:top-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-osso bg-musgo text-[17px] text-osso shadow-[0_10px_24px_-6px_rgba(20,24,29,.7)]">
              <span ref={ringRef} className="absolute inset-[-2px] animate-anel rounded-full border-2 border-musgo-claro" />
              ⇄
            </span>
          </div>

          <label className="sr-only">
            Comparar antes e depois
            <input ref={rangeRef} type="range" min={2} max={98} defaultValue={86} onChange={(e) => setTarget(Number(e.target.value) / 100)} />
          </label>
        </div>
        <div className="mt-5 flex items-center gap-5 pl-3 sm:justify-center sm:gap-7 sm:pl-0 text-[16px] font-medium">
          <button type="button" onClick={() => setTarget(0.97)} className="link-traco min-h-11 cursor-pointer">Ver as ideias</button>
          <span aria-hidden className="text-musgo">⇄</span>
          <button type="button" onClick={() => setTarget(0.03)} className="link-traco min-h-11 cursor-pointer">Ver o site</button>
        </div>
      </Reveal>
    </section>
  );
}
