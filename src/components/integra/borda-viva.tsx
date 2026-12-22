import { useEffect, useRef } from "react";

/*
 * Borda viva — Integra Sites ("Card Borda Elétrica"), versão Kova.
 * Baseado em "Electric Border (iOS Safe)" de Bálint Ferenczy (CodePen), licença MIT:
 * https://codepen.io/BalintFerenczy/pen/yyYErXa (aviso em THIRD_PARTY_NOTICES.md).
 * Adaptações: o raio virou três linhas finas que ondulam e se cruzam, sem brilho nem cor neon,
 * acompanha o tamanho do cartão, usa a densidade da tela e para fora da área visível.
 */

const OITAVAS = 2; // poucas camadas: onda macia, sem serrilhado
const MARGEM = 28;

const random = (x: number) => (Math.sin(x * 12.9898) * 43758.5453) % 1;

function noise2D(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  return random(i + j * 57) * (1 - ux) * (1 - uy) + random(i + 1 + j * 57) * ux * (1 - uy) + random(i + (j + 1) * 57) * (1 - ux) * uy + random(i + 1 + (j + 1) * 57) * ux * uy;
}

function ruido(x: number, tempo: number, semente: number) {
  let y = 0, amplitude = 0.11, frequencia = 3;
  for (let i = 0; i < OITAVAS; i++) {
    y += amplitude * noise2D(frequencia * x + semente * 100, tempo * 0.9 * (i + 1));
    frequencia *= 1.6;
    amplitude *= 0.45;
  }
  return y;
}

/** Ponto do contorno de um retângulo arredondado, na distância d a partir do canto superior esquerdo. */
function ponto(d: number, w: number, h: number, r: number) {
  const sw = w - 2 * r, sh = h - 2 * r, arco = (Math.PI * r) / 2;
  const canto = (cx: number, cy: number, inicio: number) => ({ x: cx + r * Math.cos(inicio + d / r), y: cy + r * Math.sin(inicio + d / r) });
  if (d <= sw) return { x: r + d, y: 0 };
  d -= sw;
  if (d <= arco) return canto(w - r, r, -Math.PI / 2);
  d -= arco;
  if (d <= sh) return { x: w, y: r + d };
  d -= sh;
  if (d <= arco) return canto(w - r, h - r, 0);
  d -= arco;
  if (d <= sw) return { x: w - r - d, y: h };
  d -= sw;
  if (d <= arco) return canto(r, h - r, Math.PI / 2);
  d -= arco;
  if (d <= sh) return { x: 0, y: h - r - d };
  d -= sh;
  return canto(r, r, Math.PI);
}

type BordaVivaProps = {
  cor: string;
  raio: number;
  /** Quanto o traço treme, em px (aproximado). */
  tremor?: number;
  /** "continua" treme sempre; "assenta" começa ondulando e termina em linha limpa. */
  modo?: "continua" | "assenta";
  parada?: boolean;
};

/** Coloque dentro de um elemento `relative`; a borda segue o tamanho dele. */
export default function BordaViva({ cor, raio, tremor = 5, modo = "continua", parada = false }: BordaVivaProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current, ctx = cv?.getContext("2d"), pai = cv?.parentElement;
    if (!cv || !ctx || !pai) return;
    const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const assenta = modo === "assenta";
    let raf = 0, antes = 0, t = 0, vida = assenta && !reduzir ? 1 : 0, w = 0, h = 0, visivel = false;

    const desenhar = () => {
      const forca = (assenta ? vida * vida : 1) * tremor * 9;
      const total = 2 * (w - 2 * raio) + 2 * (h - 2 * raio) + 2 * Math.PI * raio;
      const n = Math.floor(total / 3);
      ctx.clearRect(0, 0, w + 2 * MARGEM, h + 2 * MARGEM);
      for (const linha of [0, 1, 2]) {
        if (linha && forca < 0.5) continue;
        ctx.globalAlpha = [1, 0.6, 0.35][linha];
        ctx.lineWidth = linha ? 1 : 1.75;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const p = ponto((i / n) * total, w, h, raio);
          // junta o começo e o fim do traço sem degrau
          const junta = Math.min(1, i / 40, (n - i) / 40) * forca;
          const q = (i / n) * (total / 260);
          ctx.lineTo(MARGEM + p.x + ruido(q, t, linha * 4) * junta, MARGEM + p.y + ruido(q, t, linha * 4 + 1) * junta);
        }
        ctx.closePath();
        ctx.stroke();
      }
    };
    const quadro = (agora: number) => {
      const dt = antes ? Math.min(50, agora - antes) / 1000 : 0;
      antes = agora;
      t += dt * 0.7;
      if (assenta) vida = Math.max(0, vida - dt / 1.5);
      desenhar();
      raf = visivel && (!assenta || vida > 0) ? requestAnimationFrame(quadro) : 0;
    };
    const ligar = () => {
      if (raf || !visivel || parada || (assenta && vida === 0)) return;
      antes = 0;
      raf = requestAnimationFrame(quadro);
    };
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = pai.offsetWidth; h = pai.offsetHeight;
      cv.width = (w + 2 * MARGEM) * dpr; cv.height = (h + 2 * MARGEM) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.strokeStyle = cor; ctx.lineJoin = "round";
      desenhar();
    });
    ro.observe(pai);
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; ligar(); });
    io.observe(pai);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [cor, raio, tremor, modo, parada]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute z-10 max-w-none" style={{ inset: -MARGEM, width: `calc(100% + ${2 * MARGEM}px)`, height: `calc(100% + ${2 * MARGEM}px)` }} />;
}
