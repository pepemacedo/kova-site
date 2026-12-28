// Prancheta de movimento: ângulos aproximados das articulações ao longo de um passo.
// Desenho ilustrativo, não é medição. Cada par é [fase do passo, ângulo em graus].
const MOVIMENTOS = {
  caminhar: {
    segundos: 2.4, voo: 0, cotovelo: 22, tronco: 3, rastro: 56,
    quadril: [[0, 28], [.15, 22], [.5, -12], [.62, -4], [.85, 30]],
    joelho: [[0, 5], [.14, 17], [.4, 5], [.55, 30], [.72, 60], [.95, 4]],
    tornozelo: [[0, 0], [.08, -6], [.45, 11], [.62, -17], [.8, 1]],
  },
  correr: {
    segundos: 1.5, voo: 16, cotovelo: 88, tronco: 9, rastro: 66,
    quadril: [[0, 34], [.15, 24], [.4, -12], [.55, 6], [.78, 48], [.9, 42]],
    joelho: [[0, 16], [.15, 40], [.38, 16], [.55, 70], [.7, 104], [.92, 22]],
    tornozelo: [[0, 6], [.18, 20], [.42, -22], [.65, -4], [.85, 6]],
  },
};
const COXA = 88, PERNA = 88, PE = 32, TRONCO = 104, BRACO = 54, CHAO = 380, X = 430;
const rad = (g) => (g * Math.PI) / 180;
const resto = (n) => ((n % 1) + 1) % 1;

// Curva suave e contínua entre os pontos (o fim do passo emenda no começo)
function valor(pontos, fase) {
  const f = resto(fase), n = pontos.length;
  const p = (i) => {
    const volta = Math.floor(i / n), [t, v] = pontos[((i % n) + n) % n];
    return [t + volta, v];
  };
  let i = n - 1;
  while (i > 0 && pontos[i][0] > f) i--;
  const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
  const h = c[0] - b[0], u = (f - b[0]) / h;
  const m1 = ((c[1] - a[1]) / (c[0] - a[0])) * h, m2 = ((d[1] - b[1]) / (d[0] - b[0])) * h;
  return (2 * u ** 3 - 3 * u ** 2 + 1) * b[1] + (u ** 3 - 2 * u ** 2 + u) * m1
    + (-2 * u ** 3 + 3 * u ** 2) * c[1] + (u ** 3 - u ** 2) * m2;
}

const entre = (a, b, t) => a + (b - a) * t;

// t = 0 caminha, t = 1 corre; no meio, mistura os dois
function movimento(t) {
  const c = MOVIMENTOS.caminhar, r = MOVIMENTOS.correr, m = {};
  ["segundos", "voo", "cotovelo", "tronco", "rastro"].forEach((k) => { m[k] = entre(c[k], r[k], t); });
  m.angulo = (nome, fase) => entre(valor(c[nome], fase), valor(r[nome], fase), t);
  return m;
}

function perna(mov, fase) {
  const q = rad(mov.angulo("quadril", fase)), s = q - rad(mov.angulo("joelho", fase));
  const t = rad(mov.angulo("tornozelo", fase));
  const joelho = [COXA * Math.sin(q), COXA * Math.cos(q)];
  const tornozelo = [joelho[0] + PERNA * Math.sin(s), joelho[1] + PERNA * Math.cos(s)];
  const ponta = [tornozelo[0] + PE * Math.cos(s + t), tornozelo[1] - PE * Math.sin(s + t)];
  return [[0, 0], joelho, tornozelo, ponta];
}

function braco(mov, fase, ombro) {
  const a = rad(-mov.angulo("quadril", fase) * .75 + 4), b = a + rad(mov.cotovelo);
  const cotovelo = [ombro[0] + BRACO * Math.sin(a), ombro[1] + BRACO * Math.cos(a)];
  return [ombro, cotovelo, [cotovelo[0] + BRACO * Math.sin(b), cotovelo[1] + BRACO * Math.cos(b)]];
}

function pose(mov, fase, x) {
  const perto = perna(mov, fase), longe = perna(mov, fase + .5);
  const maisBaixo = Math.max(...[...perto, ...longe].map((p) => p[1]));
  const voo = mov.voo * Math.max(0, Math.sin(4 * Math.PI * (fase - .38))) ** 2;
  const y = CHAO - 8 - voo - maisBaixo;
  const inclina = rad(mov.tronco);
  const ombro = [TRONCO * Math.sin(inclina), -TRONCO * Math.cos(inclina)];
  const em = (pontos) => pontos.map(([a, b]) => [x + a, y + b]);
  return {
    perto: em(perto), longe: em(longe), tronco: em([[0, 0], ombro]),
    bracoPerto: em(braco(mov, fase, ombro)), bracoLonge: em(braco(mov, fase + .5, ombro)),
    cabeca: em([[ombro[0] + 9, ombro[1] - 40]])[0],
  };
}

// Pose parada, com os ângulos escritos à mão (0 = para baixo, 90 = para a frente)
function poseParada({ quadril, tronco, perto, longe, bracoPerto, bracoLonge }) {
  const anda = ([x, y], tamanho, g) => [x + tamanho * Math.sin(rad(g)), y + tamanho * Math.cos(rad(g))];
  const cadeia = (inicio, tamanhos, angulos) => angulos.reduce((l, g, i) => [...l, anda(l[i], tamanhos[i], g)], [inicio]);
  const ombro = anda(quadril, TRONCO, 180 - tronco);
  return {
    perto: cadeia(quadril, [COXA, PERNA, PE], perto), longe: cadeia(quadril, [COXA, PERNA, PE], longe),
    tronco: [quadril, ombro], cabeca: anda(ombro, 41, 180 - tronco - 10),
    bracoPerto: cadeia(ombro, [BRACO, BRACO], bracoPerto), bracoLonge: cadeia(ombro, [BRACO, BRACO], bracoLonge),
  };
}

// Um pedaço do corpo: cápsula que afina de uma ponta à outra
function parte([ax, ay], [bx, by], ra, rb) {
  const l = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) / l;
  const f = (n) => n.toFixed(1);
  return `M${f(ax + nx * ra)} ${f(ay + ny * ra)}L${f(bx + nx * rb)} ${f(by + ny * rb)}A${rb} ${rb} 0 0 0 ${f(bx - nx * rb)} ${f(by - ny * rb)}L${f(ax - nx * ra)} ${f(ay - ny * ra)}A${ra} ${ra} 0 0 0 ${f(ax + nx * ra)} ${f(ay + ny * ra)}Z`;
}
const membro = (pontos, raios) => pontos.slice(1).map((p, i) => parte(pontos[i], p, raios[i], raios[i + 1])).join("");
const formaPerna = (p) => membro(p, [17, 12, 7.5, 5.5]);
const formaBraco = (p) => membro(p, [10, 8, 5.5]);
const formaTronco = ([q, o]) => parte(q, o, 16, 19);
const formaCabeca = ([x, y]) => `M${(x - 19).toFixed(1)} ${y.toFixed(1)}a19 22 0 1 0 38 0a19 22 0 1 0-38 0Z`;

// Corpo inteiro num traçado só, para o rastro
const silhueta = (p) => formaPerna(p.longe) + formaBraco(p.bracoLonge) + formaTronco(p.tronco) + formaPerna(p.perto) + formaBraco(p.bracoPerto) + formaCabeca(p.cabeca);
const mira = ([x, y]) => `M${(x - 5).toFixed(1)} ${y.toFixed(1)}a5 5 0 1 0 10 0a5 5 0 1 0-10 0m-10 0h6m18 0h6m-15-15v6m0 18v6`;

// Lado de lá em petróleo e lado de cá em laranja, como as duas fitas do logo
const corpo = (p) => `<path class="longe" d="${formaBraco(p.bracoLonge)}${formaPerna(p.longe)}"/><path class="tronco" d="${formaTronco(p.tronco)}${formaCabeca(p.cabeca)}"/><path class="perto" d="${formaPerna(p.perto)}"/><path class="perto" d="${formaBraco(p.bracoPerto)}"/><path class="mira" d="${p.perto.slice(0, 3).map(mira).join("")}"/>`;

// No computador o rastro é maior e passa por trás do título
const RASTRO = ["#EE9A63", "#C99A7E", "#7FA6A8", "#3F93A3", "#2B7F90", "#2B7F90", "#2B7F90", "#2B7F90"];
const telaLarga = matchMedia("(min-width: 56.01rem)");
function cena(mov, fase) {
  let rastro = "";
  for (let k = telaLarga.matches ? 8 : 5; k >= 1; k--) {
    const p = pose(mov, fase - k * .115, X - (k * .115 * mov.rastro) / .085);
    rastro += `<path fill="${RASTRO[k - 1]}" opacity="${(k < 5 ? .62 - k * .1 : .24 - k * .02).toFixed(2)}" d="${silhueta(p)}"/>`;
  }
  return rastro + corpo(pose(mov, fase, X));
}

// Para quem: levantar da cadeira e atacar uma bola de vôlei
const sentado = poseParada({ quadril: [112, 281], tronco: 6, perto: [88, 0, 90], longe: [84, 6, 90], bracoPerto: [30, 78], bracoLonge: [38, 84] });
const subindo = poseParada({ quadril: [152, 246], tronco: 40, perto: [62, -14, 90], longe: [62, -12, 90], bracoPerto: [62, 78], bracoLonge: [72, 88] });
const emPe = poseParada({ quadril: [206, 196], tronco: 2, perto: [3, -2, 90], longe: [-5, -2, 90], bracoPerto: [-4, 14], bracoLonge: [8, 22] });
const impulso = poseParada({ quadril: [84, 246], tronco: 28, perto: [60, -20, 88], longe: [47, -42, 88], bracoPerto: [-60, -40], bracoLonge: [-48, -30] });
const ataque = poseParada({ quadril: [196, 214], tronco: -8, perto: [-6, -62, 10], longe: [22, -48, 30], bracoPerto: [170, 148], bracoLonge: [98, 112] });
const DESENHOS = {
  levantar: `<path class="objeto" d="M62 196v176M62 304h92v68"/><path class="chao" d="M30 ${CHAO}H340"/><path fill="#2B7F90" opacity=".38" d="${silhueta(sentado)}"/><path fill="#E08A52" opacity=".45" d="${silhueta(subindo)}"/>${corpo(emPe)}`,
  volei: `<path class="chao" d="M30 ${CHAO}H400"/><path class="objeto" d="M352 372V92M352 96h48M352 122h48M352 148h48M352 174h48M376 96v78M399 96v78"/><path fill="#2B7F90" opacity=".38" d="${silhueta(impulso)}"/>${corpo(ataque)}<g class="bola"><circle cx="272" cy="22" r="19"/><path d="M254 16c12 2 24 10 28 22M263 5c10 8 22 10 28 9M253 27c8-1 14 4 16 13"/></g>`,
};
document.querySelectorAll("[data-desenho]").forEach((svg) => { svg.innerHTML = DESENHOS[svg.dataset.desenho]; });

// Campo: as jardas passam sob os pés
const JARDA = 220;
const pista = document.querySelector("[data-pista]");
pista.innerHTML = Array(4).fill([10, 20, 30, 40, 50, 40, 30, 20, 10, "G"].map((n) => `<span>${n}</span>`).join("")).join("");

// Ao fundo, jardas gigantes passam mais devagar: é o que dá profundidade
const LARGURA_FUNDO = 640;
const fundo = document.querySelector("[data-fundo]");
fundo.innerHTML = Array(3).fill([20, 30, 40, 50].map((n) => `<span>${n}</span>`).join("")).join("");

// Largada: as cinco luzes acendem enquanto ele caminha; quando apagam, ele corre
const palco = document.querySelector("[data-cena]"), luzes = document.querySelectorAll("[data-luzes] i");
const sinal = document.querySelector("[data-sinal]"), ritmo = document.querySelector("[data-ritmo]");
const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LUZ = .7, APAGA = 4.3, ACELERA = 2.6, JANELA = 5;
let fase = .04, tempo = 0, distancia = 0, anterior = 0, quadro = 0, leituras = [], escala = 1;
const medir = () => { escala = Math.min(palco.clientWidth / 540, palco.clientHeight / 381); };
addEventListener("resize", medir);
medir();

function animar(agora) {
  const dt = Math.max(0, Math.min(agora - anterior, 60)) / 1000;
  anterior = agora;
  tempo += dt;
  const u = Math.min(Math.max((tempo - APAGA) / ACELERA, 0), 1);
  const mov = movimento(u * u * (3 - 2 * u)), avanco = dt / mov.segundos;
  fase = resto(fase + avanco);
  distancia += ((avanco * mov.rastro) / .085) * escala;
  palco.innerHTML = cena(mov, fase);
  pista.style.transform = `translateX(${(-(distancia % (JARDA * 10))).toFixed(1)}px)`;
  fundo.style.transform = `translate(${(-((distancia * .22) % (LARGURA_FUNDO * 4))).toFixed(1)}px, ${(scrollY * .25).toFixed(1)}px)`;
  palco.style.transform = `translateX(${telaLarga.matches ? Math.min(scrollY * .2, 40).toFixed(1) : 0}px)`;
  luzes.forEach((l, i) => l.classList.toggle("acesa", tempo < APAGA && tempo > (i + 1) * LUZ));
  ritmo.textContent = tempo < APAGA ? "Caminhando" : "Correndo";
  leituras.push([tempo, mov.angulo("joelho", fase)]);
  while (leituras[0][0] < tempo - JANELA) leituras.shift();
  desenharSinal();
  quadro = requestAnimationFrame(animar);
}
function desenharSinal() {
  sinal.setAttribute("d", `M${leituras.map(([t, a]) => `${(100 - ((tempo - t) / JANELA) * 100).toFixed(2)} ${(37 - a * .33).toFixed(1)}`).join("L")}`);
}
if (semAnimacao) {
  const mov = movimento(1);
  palco.innerHTML = cena(mov, .7);
  ritmo.textContent = "Correndo";
  tempo = JANELA;
  leituras = Array.from({ length: 120 }, (_, i) => [(i / 119) * JANELA, mov.angulo("joelho", ((i / 119) * JANELA) / mov.segundos)]);
  desenharSinal();
} else {
  palco.innerHTML = cena(movimento(0), fase);
  new IntersectionObserver((itens) => {
    const e = itens[itens.length - 1];
    cancelAnimationFrame(quadro);
    if (!e.isIntersecting) return;
    tempo = 0;
    leituras = [];
    anterior = performance.now();
    quadro = requestAnimationFrame(animar);
  }).observe(palco);
}

// Pedido: as escolhas montam a mensagem e desenham a jogada na prancheta
const jogada = document.querySelector("[data-jogada]"), legenda = document.querySelector("[data-legenda]");
const voce = document.querySelector("[data-voce]");
const pedido = document.querySelector("[data-pedido]"), mensagem = document.querySelector("[data-mensagem]");
const enviar = document.querySelector("[data-enviar]");
function montarPedido() {
  const { onde, cidade, quem } = Object.fromEntries(new FormData(pedido));
  const texto = `Olá, Nicholas! Vi o seu site e gostaria de agendar um atendimento${{ domiciliar: " domiciliar", clinica: " na clínica" }[onde] || ""}${quem ? ` para ${quem}` : ""}.${cidade ? ` Estou em ${cidade}.` : ""}`;
  mensagem.textContent = texto;
  jogada.dataset.jogada = onde || "";
  voce.textContent = cidade ? `Você, em ${cidade}` : "Você";
  legenda.textContent = { domiciliar: "O Nicholas vai até a sua casa.", clinica: "Você vai até a clínica." }[onde] || "Escolha onde quer ser atendido para ver a jogada.";
  enviar.dataset.zap = texto;
}
pedido.addEventListener("change", montarPedido);
addEventListener("pageshow", montarPedido); // o navegador pode devolver escolhas ao voltar para a página

// Barra do topo: vira uma faixa fina depois do começo e marca a seção atual
const barra = document.querySelector("[data-barra]");
const encolher = () => barra.classList.toggle("compacta", scrollY > 80);
addEventListener("scroll", encolher, { passive: true });
encolher();
const atual = new IntersectionObserver((itens) => itens.forEach((e) => {
  const link = document.querySelector(`nav a[href="#${e.target.id}"]`);
  if (e.isIntersecting) link.setAttribute("aria-current", "true");
  else link.removeAttribute("aria-current");
}), { rootMargin: "-45% 0px -54% 0px" });
document.querySelectorAll("nav a").forEach((a) => atual.observe(document.querySelector(a.hash)));

// Experiência: as linhas entram uma a uma, como num painel de tempos
const painel = document.querySelector("[data-sequencia]");
[...painel.children].forEach((li, i) => li.style.setProperty("--i", i));
if (!semAnimacao) {
  painel.classList.add("espera");
  const entrada = new IntersectionObserver((itens) => {
    if (!itens.some((e) => e.isIntersecting)) return;
    painel.classList.remove("espera");
    entrada.disconnect();
  }, { threshold: .15 });
  entrada.observe(painel);
}

// Botão fixo no celular: aparece quando o do topo sai da tela e some no contato
const fixo = document.querySelector("[data-fixo]"), visiveis = new Set();
const vigia = new IntersectionObserver((itens) => {
  itens.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
  fixo.classList.toggle("visivel", visiveis.size === 0);
});
document.querySelectorAll(".topo .btn, #agendar, .contato, .rodape").forEach((el) => vigia.observe(el));

// Vitrine: faixa.js mostra a mensagem; aqui só impede o salto da página
document.addEventListener("click", (e) => { if (e.target.closest("a[data-zap]")) e.preventDefault(); });

document.querySelector("[data-ano]").textContent = new Date().getFullYear();
