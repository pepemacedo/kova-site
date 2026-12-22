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
const Line = ({ w = "100%", c = "bg-pedra" }: { w?: string; c?: string }) => <span className={`block h-[0.9cqw] min-h-[3px] rounded-full ${c}`} style={{ width: w }} />;

const PIECES: Piece[] = [
  { x: 4, y: 10, w: 16, h: 6, cx: 0.1, cy: 0.23, r: -8, m: [0.27, 0.27],
    messy: <div className={`${note} relative bg-pedra`}><Tape />logo?? algo com folha</div>,
    clean: <div className="flex h-full items-center gap-[1cqw] text-[1.7cqw] font-semibold text-tinta"><span className="aspect-square h-[80%] rounded-full bg-musgo shadow-[inset_0_-3px_6px_rgba(0,0,0,.2)]" />Seu espaço</div> },
  { x: 50, y: 10.5, w: 28, h: 5, cx: 0.51, cy: 0.1, r: 5, m: [0.76, 0.285],
    messy: <div className={`${chalk} border border-dashed border-osso/30 px-3 py-1.5`}>menu: sobre, atendimentos, contato…</div>,
    clean: <div className="flex h-full items-center justify-end gap-[2.2cqw] text-[1.35cqw] text-ardosia"><span>Sobre</span><span>Atendimentos</span><span>Contato</span></div> },
  { x: 81, y: 9.5, w: 15, h: 7, cx: 0.47, cy: 0.33, r: -10, m: [0.3, 0.35],
    messy: <div className={`${note} bg-musgo-claro`}>botão do whats!!</div>,
    clean: <div className="grid h-full place-items-center rounded-full bg-musgo text-[1.35cqw] font-medium text-osso shadow-[0_6px_14px_-6px_rgba(78,106,89,.9)]">Agendar</div> },
  { x: 4, y: 24, w: 50, h: 19, cx: 0.22, cy: 0.43, r: 4, m: [0.25, 0.455],
    messy: <div className={`${note} relative max-w-[210px] bg-osso`}><Tape /><s className="decoration-ardosia/60">resultado garantido</s><br />frase principal: falar de cuidado</div>,
    clean: <p className="text-[4.1cqw] leading-[1.02] font-semibold tracking-tight text-tinta">Um espaço para cuidar de você, no seu tempo.</p> },
  { x: 4, y: 46, w: 42, h: 8, cx: 0.09, cy: 0.62, r: -6, m: [0.27, 0.575],
    messy: <div className={chalk}>explicar online<br />+ presencial</div>,
    clean: <p className="text-[1.6cqw] leading-snug text-ardosia">Atendimento presencial e online, com hora marcada e sem pressa.</p> },
  { x: 4, y: 58, w: 21, h: 8, cx: 0.34, cy: 0.64, r: 9,
    messy: <div className={`${note} bg-pedra`}>agendar → link direto</div>,
    clean: <div className="flex h-full items-center justify-center gap-[1cqw] rounded-full bg-tinta text-[1.45cqw] font-medium text-osso shadow-[0_10px_20px_-10px_rgba(20,24,29,.9)]">Agendar conversa <span className="text-musgo-claro">→</span></div> },
  { x: 60, y: 22, w: 36, h: 44, cx: 0.27, cy: 0.82, r: -5,
    messy: <div className="bg-osso p-2 pb-7 shadow-[0_18px_34px_-12px_rgba(0,0,0,.8)]"><div className="grid h-20 w-28 place-items-center bg-ardosia font-mao text-[18px] text-osso/70">foto?</div><span className="absolute bottom-1.5 left-3 font-mao text-[16px] text-tinta">do consultório</span></div>,
    clean: (
      <div className="relative h-full overflow-hidden rounded-[1.4cqw] bg-pedra shadow-[inset_0_0_0_1px_rgba(20,24,29,.06),0_18px_30px_-18px_rgba(20,24,29,.6)]">
        <span className="absolute -right-[12%] -bottom-[18%] aspect-square w-[78%] rounded-full bg-musgo-claro/70" />
        <span className="absolute top-[16%] left-[14%] aspect-square w-[30%] rounded-full bg-musgo shadow-[0_10px_20px_-8px_rgba(20,24,29,.6)]" />
        <span className="absolute bottom-[14%] left-[12%] h-[3%] w-[34%] rounded-full bg-tinta/15" />
      </div>
    ) },
  ...(["Online", "Presencial", "Horários"] as const).map((t, i): Piece => ({
    x: 4 + i * 31.5, y: 72, w: 29, h: 21,
    cx: [0.08, 0.45, 0.41][i], cy: [0.87, 0.78, 0.53][i], r: [12, -12, 7][i],
    m: ([[0.27, 0.95], [0.45, 0.72], [0.76, 0.545]] as [number, number][])[i],
    messy: <div className={`${note} ${i === 1 ? "bg-musgo-claro" : "bg-pedra"}`}>{["online?", "presencial", "horários ???"][i]}</div>,
    clean: (
      <div className="flex h-full flex-col justify-between rounded-[1.2cqw] bg-osso p-[1.6cqw] shadow-[0_1px_0_rgba(20,24,29,.06),0_14px_26px_-16px_rgba(20,24,29,.55)] ring-1 ring-pedra">
        <span className="flex items-center gap-[0.8cqw] text-[1.5cqw] font-semibold text-tinta"><span className="aspect-square w-[1.4cqw] rounded-full bg-musgo" />{t}</span>
        <span className="flex flex-col gap-[0.7cqw]"><Line /><Line w="70%" /></span>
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
  { t: "será que meu conselho permite isso na internet?", x: 19, y: 12.5, r: -3, tipo: "grande", mx: 5, my: 10 },
  { t: "foto de jaleco?", x: 2.5, y: 36, r: 5, tipo: "giz", larga: true },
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
  { t: "quantas páginas precisa?", x: 25.5, y: 30.5, r: 3, tipo: "caixa", larga: true },
  { t: "paciente só me acha por indicação", x: 37, y: 41, r: -5, tipo: "papel", larga: true },
  { t: "e se eu mudar de clínica?", x: 42, y: 66, r: 4, tipo: "giz", larga: true },
  { t: "colocar minha formação", x: 15, y: 62, r: 5, tipo: "verde", larga: true },
  { t: "por onde eu começo??", x: 36.5, y: 82, r: -4, tipo: "grande", mx: 9, my: 79 },
  { t: "sala 12 ou 14?", x: 3, y: 79, r: -7, tipo: "giz", larga: true },
  { t: "precisa de termo pra foto?", x: 41, y: 24, r: -3, tipo: "giz", larga: true },
  { t: "avisar do estacionamento", x: 69, y: 87, r: 4, tipo: "papel" },
];

/* rabiscos e anotações que só existem no lado "antes" */
function Bagunca() {
  return (
    <>
      <svg aria-hidden viewBox="0 0 120 60" className="absolute top-[7%] left-[3%] hidden w-[110px] sm:block fill-none stroke-osso/35" strokeWidth="2"><path d="M4 40c12-30 26-34 30-10s-18 20-8 0 30-26 40-6-6 22 6 10 20-26 40-20" /></svg>
      <svg aria-hidden viewBox="0 0 100 60" className="absolute top-[34%] left-[38%] hidden w-[90px] sm:block fill-none stroke-musgo-claro/60" strokeWidth="2"><path d="M4 50C30 10 60 6 88 18" /><path d="M76 8l12 10-14 6" /></svg>
      <p aria-hidden className={`${chalk} absolute top-[50%] left-[21%] hidden text-[46px] sm:block opacity-40`}>???</p>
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
        const tx = M.l + ((p.x + p.w / 2) / 100) * M.w, ty = M.t + ((p.y + p.h / 2) / 100) * M.h;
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

    // demonstração inicial: a linha passa sozinha para mostrar a transformação
    const timers = reduce ? [] : [
      setTimeout(() => { if (!s.touched) { s.target = 0.22; kick(); } }, 700),
      setTimeout(() => { if (!s.touched) { s.target = 0.55; kick(); } }, 2600),
    ];
    if (reduce) { s.pos = s.target = 0.55; paint(); }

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
      <div className="mx-auto grid max-w-6xl gap-6 px-5 pt-14 pb-10 md:grid-cols-[1.5fr_1fr] md:items-end md:pt-20 md:pb-12">
        <div>
          <h1 className="max-w-[17ch] animate-subir text-[clamp(2.1rem,6vw,2.75rem)] leading-[1.05] font-semibold tracking-tight text-tinta [animation-delay:.1s]">
            Sites e links de bio para profissionais{" "}
            <span className="relative inline-block whitespace-nowrap">
              da saúde.
              <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-[0.18em] left-0 h-[0.32em] w-full overflow-visible">
                <path d="M3 11C60 5 130 3 200 6s80 4 97 1" pathLength={1} fill="none" strokeWidth="5" strokeLinecap="round" className="animate-tracar stroke-musgo-claro" style={{ strokeDasharray: 1 }} />
              </svg>
            </span>
          </h1>
        </div>
        <div className="animate-subir md:pb-1 [animation-delay:.25s]">
          <p className="text-ardosia">Para médicos, dentistas, fisioterapeutas, psicólogos e outros profissionais que precisam divulgar o trabalho sem sair das regras do conselho.</p>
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
            <p className="absolute top-5 left-5 rounded-full bg-osso/10 px-3 py-1 text-[12px] font-medium tracking-[0.14em] text-osso/80 uppercase ring-1 ring-osso/15 backdrop-blur-sm">Antes<span className="hidden sm:inline"> · ideias soltas</span></p>
          </div>

          {/* Depois: estrutura */}
          <div className="absolute inset-0 bg-pedra" style={{ clipPath: "inset(0 0 0 var(--pos))" }}>
            <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(20,24,29,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,24,29,.05) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
            <div className="absolute top-1/2 left-1/2 aspect-[16/10] w-[min(88%,900px,calc(min(78vh,720px)*1.3))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[14px] bg-osso shadow-[0_50px_90px_-40px_rgba(20,24,29,.7),0_0_0_1px_rgba(20,24,29,.08)]">
              <div className="flex h-[6%] items-center gap-[0.8%] border-b border-pedra px-[1.6%]">
                {[0, 1, 2].map((i) => <span key={i} className="aspect-square h-[34%] rounded-full bg-pedra ring-1 ring-tinta/10" />)}
                <span className="mx-auto h-[52%] w-[30%] rounded-full bg-pedra/80" />
              </div>
            </div>
            <p className="absolute top-5 right-5 rounded-full bg-osso px-3 py-1 text-[12px] font-medium tracking-[0.14em] text-musgo uppercase shadow-[0_6px_16px_-8px_rgba(20,24,29,.5)]">Depois<span className="hidden sm:inline"> · projeto pronto</span></p>
          </div>

          {/* Peças: se encaixam quando a linha passa */}
          <div ref={mockRef} aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 aspect-[16/10] w-[min(88%,900px,calc(min(78vh,720px)*1.3))] -translate-x-1/2 -translate-y-1/2 [container-type:inline-size]">
            {PIECES.map((p, i) => (
              <div
                key={i}
                ref={(el) => { pieceRefs.current[i] = el; }}
                className="absolute will-change-transform"
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%` }}
              >
                <div className="absolute top-1/2 left-1/2 w-max max-w-[150px] -translate-x-1/2 sm:max-w-[220px] -translate-y-1/2">{p.messy}</div>
                <div className="absolute inset-0">{p.clean}</div>
              </div>
            ))}
          </div>

          {/* Linha e alça */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-musgo-claro shadow-[0_0_0_1px_rgba(20,24,29,.25)]" style={{ left: "var(--pos)" }}>
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-osso bg-musgo text-[17px] text-osso shadow-[0_10px_24px_-6px_rgba(20,24,29,.7)]">
              <span ref={ringRef} className="absolute inset-[-2px] animate-anel rounded-full border-2 border-musgo-claro" />
              ⇄
            </span>
          </div>

          <label className="sr-only">
            Comparar antes e depois
            <input ref={rangeRef} type="range" min={2} max={98} defaultValue={86} onChange={(e) => setTarget(Number(e.target.value) / 100)} />
          </label>
        </div>
        <p className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-osso px-4 py-1.5 text-[14px] text-ardosia shadow-suave ring-1 ring-pedra">
          <span className="text-musgo">⇄</span> Arraste para os lados
        </p>
      </Reveal>
    </section>
  );
}
