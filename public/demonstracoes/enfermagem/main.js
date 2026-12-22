const $ = (s) => document.querySelector(s);
const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Um dia de cuidado: exemplo fictício */
const DIA = [
  { h: '8h', t: 'A enfermeira chega.', d: 'Antes de tudo, confere como a pessoa passou a noite.', c: 'Chegada', l: [['Pressão', '12 por 8'], ['Temperatura', '36,5 °C'], ['Dor', 'Sem queixa']] },
  { h: '9h', t: 'Faz o que foi combinado.', d: 'O curativo e a medicação seguem o plano e a receita.', c: 'Cuidados', l: [['Curativo', 'Trocado'], ['Medicação', 'Dose da manhã'], ['Banho', 'Com apoio']] },
  { h: '10h', t: 'Deixa tudo anotado.', d: 'Em palavras simples, para a família inteira entender.', c: 'Recado', q: 'Dormiu bem e tomou o café inteiro. A pele em volta do curativo está sem vermelhidão.' },
  { h: '15h', t: 'Você lê onde estiver.', d: 'O registro da visita ajuda também na próxima consulta.', c: 'Para a família', q: 'Hoje foi um dia tranquilo. Ofereçam água ao longo da tarde.' },
  { h: '20h', t: 'A noite já está organizada.', d: 'Quem fica em casa sabe o que fazer e quando.', c: 'Próximos passos', l: [['Remédio da noite', '22h'], ['Curativo', 'Não mexer'], ['Próxima visita', 'Quinta, 8h']] },
];
/* luz em cada hora: parede, luz, posição (fração da largura), inclinação, força, borrão */
const LUZ = [
  ['#DAD5C6', '#FFF1D8', .02, -30, .95, 7], ['#E0DDD1', '#FFF6E6', .16, -20, 1, 5], ['#E5E4DB', '#FFFAF1', .28, -10, 1, 4],
  ['#C9A98C', '#F6DDB8', .44, 24, .9, 7], ['#17262A', '#4F7078', .5, 34, .34, 14],
];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mistura = (a, b, k) => a + (b - a) * k;
const cor = (a, b, k) => `rgb(${rgb(a).map((v, i) => Math.round(mistura(v, rgb(b)[i], k)))})`;

const palco = $('[data-dia]'), regua = $('[data-regua]'), pilha = $('[data-pilha]');
const cartoes = DIA.map((x) => {
  const el = document.createElement('div'); el.className = 'registro';
  el.innerHTML = `<header>${x.c}<span>${x.h}</span></header>` + (x.q ? `<blockquote>${x.q}</blockquote>` : x.l.map(([a, b]) => `<p><span>${a}</span><b>${b}</b></p>`).join(''));
  pilha.append(el); return el;
});
const marcas = DIA.map((x, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = x.h; b.setAttribute('aria-label', `Ver ${x.h}`); b.onclick = () => ir(i, true);
  $('[data-marcas]').append(b); return b;
});
let pos = 0, alvo = 0, atual = -1, quadro = 0, tocou = false;
function pintar() {
  const i = Math.min(3, Math.floor(pos)), k = pos - i, a = LUZ[i], b = LUZ[i + 1], s = palco.style, W = palco.clientWidth;
  s.setProperty('--parede', cor(a[0], b[0], k)); s.setProperty('--luz', cor(a[1], b[1], k));
  s.setProperty('--luz-x', `${Math.round(mistura(a[2], b[2], k) * W)}px`); s.setProperty('--luz-s', `${mistura(a[3], b[3], k).toFixed(1)}deg`);
  s.setProperty('--forca', mistura(a[4], b[4], k).toFixed(2)); s.setProperty('--borrao', `${mistura(a[5], b[5], k).toFixed(1)}px`);
  s.setProperty('--letra', pos > 3.45 ? '#F4F5F3' : '#17262A');
  const curto = W < 900;
  cartoes.forEach((el, n) => {
    const d = n - pos, atras = Math.min(3, Math.max(0, -d)), frente = Math.max(0, d);
    el.style.transform = d > 0 ? `translateY(${(Math.min(1, frente) * 70).toFixed(1)}px) rotate(${(Math.min(1, frente) * 5).toFixed(2)}deg) scale(${1 + Math.min(1, frente) * .05})`
      : `translate3d(${(-atras * (curto ? 0 : 16)).toFixed(1)}px,${(-atras * (curto ? 17 : 24)).toFixed(1)}px,${(-atras * 60).toFixed(1)}px) rotate(${(-atras * (curto ? 0 : 1.6)).toFixed(2)}deg)`;
    el.style.opacity = d > 0 ? Math.max(0, 1 - frente * 1.7).toFixed(3) : Math.min(1, 3.4 - atras).toFixed(3); el.style.zIndex = n;
  });
  const m = Math.round(pos);
  if (m !== atual) { atual = m; $('[data-hora]').textContent = DIA[m].h; $('[data-titulo]').textContent = DIA[m].t; $('[data-texto]').textContent = DIA[m].d; regua.setAttribute('aria-valuetext', `${DIA[m].h}: ${DIA[m].t}`); marcas.forEach((b, n) => n === m ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); }
  regua.value = pos;
}
function passo() { quadro = 0; const d = alvo - pos; pos = Math.abs(d) < .002 || !suave ? alvo : pos + d * .1; pintar(); if (pos !== alvo) quadro = requestAnimationFrame(passo); }
function ir(v, dedo) { if (dedo) tocou = true; alvo = Math.min(4, Math.max(0, v)); if (!quadro) quadro = requestAnimationFrame(passo); }
regua.addEventListener('input', () => { const v = +regua.value; tocou = true; pos = v; alvo = v; pintar(); });
regua.addEventListener('change', () => ir(Math.round(+regua.value), true));
regua.addEventListener('keydown', (e) => { const p = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (p) { e.preventDefault(); ir(Math.round(alvo) + p, true); } });
let ini = null;
palco.addEventListener('pointerdown', (e) => { if (!e.target.closest('.regua')) ini = { x: e.clientX, p: pos }; });
addEventListener('pointermove', (e) => { if (ini) ir(ini.p + (e.clientX - ini.x) / palco.clientWidth * 5, true); });
for (const f of ['pointerup', 'pointercancel']) addEventListener(f, () => { if (ini) { ini = null; if (tocou) ir(Math.round(alvo)); } });
new ResizeObserver(pintar).observe(palco); pintar();
/* demonstração única: o dia passa e volta para a manhã */
if (suave) [[900, 2], [2500, 0]].forEach(([t, v]) => setTimeout(() => { if (!tocou) ir(v); }, t));

/* Cuidados: lista */
const CUIDADOS = [
  ['Curativos', 'Troca e avaliação de curativos de cirurgia, feridas e lesões de pele.', 'A orientação do médico e o material que você já tem em casa.'],
  ['Medicação com receita', 'Aplicação de remédios e injeções na dose e no horário da receita.', 'A receita dentro da validade e os remédios na embalagem.'],
  ['Depois da alta', 'Os primeiros dias de volta em casa, com as orientações do hospital colocadas em prática.', 'O resumo da alta e a data do próximo retorno.'],
  ['Sondas e drenos', 'Cuidados, limpeza e observação, com atenção a qualquer mudança.', 'O pedido médico e a data da última troca.'],
  ['Banho e mobilidade', 'Banho no leito, mudança de posição e apoio para levantar com segurança.', 'Roupa de cama limpa e espaço livre em volta da cama.'],
  ['Orientação à família', 'O que fazer entre uma visita e outra, e quando procurar o médico.', 'Suas dúvidas anotadas e quem ajuda no dia a dia.'],
];
const lista = $('[data-cuidados]');
CUIDADOS.forEach(([n, o, s], i) => {
  const li = document.createElement('li');
  li.innerHTML = `<button type="button" aria-controls="ficha-${i}">${n}</button><div class="ficha" id="ficha-${i}"><p>${o}</p><h3>Deixe separado</h3><p>${s}</p><button class="botao" type="button">Perguntar no WhatsApp</button></div>`;
  li.firstChild.onclick = () => { const fecha = innerWidth < 900 && li.classList.contains('aberto'); abrir(fecha ? -1 : i); };
  li.querySelector('.botao').onclick = () => zap(`Olá, Celina! Quero saber sobre ${n.toLowerCase()} em casa.`);
  lista.append(li);
});
function abrir(i) { [...lista.children].forEach((li, n) => { li.classList.toggle('aberto', n === i); li.firstChild.setAttribute('aria-expanded', n === i); }); }
abrir(0);

/* Navbar: aberta no topo, recolhe no logo ao descer, abre ao subir, com mouse ou teclado */
const nav = $('[data-navbar]'); let antes = scrollY;
function rolar() { const y = scrollY, d = y - antes; if (y <= 24) nav.dataset.estado = 'topo'; else if (Math.abs(d) < 6) return; else nav.dataset.estado = d > 0 ? 'recolhida' : 'capsula'; antes = y; }
const reabrir = () => { if (nav.dataset.estado === 'recolhida') nav.dataset.estado = 'capsula'; };
nav.addEventListener('focusin', reabrir); nav.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && reabrir()); addEventListener('scroll', rolar, { passive: true }); rolar();
