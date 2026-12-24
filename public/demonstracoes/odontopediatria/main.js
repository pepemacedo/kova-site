const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");

$("#ano").textContent = new Date().getFullYear();

// ── topo: recolhe ao descer, reabre ao subir e sai de cena no rodapé ──
const topo = $("#topo");
let ultimoY = scrollY;
addEventListener("scroll", () => {
  const y = scrollY;
  topo.classList.toggle("rolou", y > 40);
  if (Math.abs(y - ultimoY) > 6) {
    topo.classList.toggle("recolhido", y > ultimoY && y > 160);
    ultimoY = y;
  }
}, { passive: true });
new IntersectionObserver(([e]) => topo.classList.toggle("no-rodape", e.isIntersecting), { rootMargin: "0px 0px -88% 0px" }).observe($("#contato"));

// ── estojo de serviços: uma gaveta aberta por vez ──
const gavetas = $$(".gaveta");
gavetas.forEach((g) => $("button", g).addEventListener("click", () => {
  gavetas.forEach((x) => {
    x.classList.toggle("aberta", x === g);
    const b = $("button", x);
    b.setAttribute("aria-expanded", String(x === g));
    // sempre há uma gaveta aberta, então a atual não recolhe
    if (x === g) b.setAttribute("aria-disabled", "true");
    else b.removeAttribute("aria-disabled");
  });
}));

// ── horário: destaca o dia de hoje ──
const hoje = new Date().getDay();
$$("[data-dias]").forEach((tr) => {
  const [de, ate] = tr.dataset.dias.split("-").map(Number);
  tr.classList.toggle("hoje", hoje >= de && hoje <= ate);
});

// ── escovação: as manchas ficam em um canvas por cima do molar e somem onde a escova passa ──
const palco = $("#palco-dente"), tela = $("#manchas"), area = $("#area-dente"), escova = $("#cursor-escova");
const botaoEscova = $("#escovar"), avisoEscova = $("#aviso-escova");
const ctx = tela.getContext("2d", { willReadFrequently: true });
// contorno do molar, na escala da arte recortada (1700 x 1600)
const CONTORNO = [[350, 830], [400, 740], [470, 728], [550, 770], [610, 800], [760, 800], [792, 850], [792, 960], [765, 1070], [700, 1320], [630, 1320], [575, 1130], [540, 1105], [505, 1130], [430, 1320], [335, 1320], [326, 1050], [322, 960]];
// cada mancha é uma linha grossa de ponta redonda: x, y, dx, dy, espessura
const MANCHAS = [[405, 865, 60, 22, 62], [560, 940, 70, -26, 88], [725, 900, 26, 40, 54], [385, 1040, 30, 46, 58], [620, 1060, 80, -8, 50], [392, 1210, -8, 44, 40], [672, 1215, -12, 50, 36], [520, 1050, 6, 14, 40]];
const ESCALA = tela.width / 1700;
let total = 0, limpo = false, automatico = 0;

function sujar() {
  cancelAnimationFrame(automatico);
  limpo = false;
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, tela.width, tela.height);
  ctx.save();
  ctx.scale(ESCALA, ESCALA);
  ctx.beginPath();
  CONTORNO.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip();
  ctx.lineCap = "round";
  ctx.filter = "blur(3px)";
  ctx.strokeStyle = "rgba(205, 152, 70, .6)";
  for (const [x, y, dx, dy, espessura] of MANCHAS) {
    ctx.lineWidth = espessura;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + dx * .3, y + dy * 1.1, x + dx, y + dy);
    ctx.stroke();
  }
  ctx.filter = "none";
  ctx.restore();
  total = sujeira();
  botaoEscova.textContent = "Escovar por mim";
  avisoEscova.textContent = "";
}
function sujeira() {
  const d = ctx.getImageData(130, 340, 290, 340).data;
  let soma = 0;
  for (let i = 3; i < d.length; i += 32) soma += d[i];
  return soma;
}
function terminar() {
  limpo = true;
  cancelAnimationFrame(automatico);
  ctx.clearRect(0, 0, tela.width, tela.height);
  palco.classList.remove("escovando");
  avisoEscova.textContent = "Pronto, limpinho. Agora é a vez dos seus.";
  botaoEscova.textContent = "Sujar de novo";
}
// x e y em pixels do canvas
function escovarEm(x, y, r = 44) {
  if (limpo) return;
  ctx.globalCompositeOperation = "destination-out";
  const g = ctx.createRadialGradient(x, y, r * .5, x, y, r);
  g.addColorStop(0, "rgba(0, 0, 0, .75)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function moverEscova(x, y) {
  const k = palco.clientWidth / tela.width, w = escova.offsetWidth;
  // a ponta com cerdas fica em 60% / 25% do desenho da escova
  escova.style.transform = `translate(${x * k - w * .6}px, ${y * k - w * .25}px)`;
}
function aoMover(e) {
  if (limpo || automatico) return;
  const c = tela.getBoundingClientRect();
  const x = (e.clientX - c.left) / c.width * tela.width, y = (e.clientY - c.top) / c.height * tela.height;
  const noDente = x > 120 && x < 440 && y > 330 && y < 700;
  palco.classList.toggle("escovando", noDente);
  if (!noDente) return;
  moverEscova(x, y);
  escovarEm(x, y);
  if (sujeira() < total * .12) terminar();
}
// só a área do molar segura o toque; no resto da arte o dedo rola a página normalmente
area.addEventListener("pointermove", aoMover);
area.addEventListener("pointerdown", aoMover);
["pointerleave", "pointerup", "pointercancel"].forEach((t) => area.addEventListener(t, (e) => {
  if (!automatico && (t !== "pointerup" || e.pointerType !== "mouse")) palco.classList.remove("escovando");
}));

botaoEscova.addEventListener("click", () => {
  if (limpo) return sujar();
  if (automatico) return;
  if (semMovimento.matches) return terminar();
  palco.classList.add("escovando");
  const inicio = performance.now(), DURACAO = 2600;
  const passo = (agora) => {
    const t = Math.min(1, (agora - inicio) / DURACAO);
    const x = 280 + Math.sin(t * Math.PI * 18) * 125, y = 370 + t * 290;
    moverEscova(x, y);
    escovarEm(x, y, 70);
    if (t < 1) automatico = requestAnimationFrame(passo);
    else { terminar(); automatico = 0; }
  };
  automatico = requestAnimationFrame(passo);
});
sujar();
