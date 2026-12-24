const $ = (s) => document.querySelector(s);

/* Cuidados: troca a cena, a cor da parede e o texto */
const cuidados = $('[data-cuidados]'), opcoes = [...cuidados.querySelectorAll('.lista button')];
opcoes.forEach((b, i) => b.addEventListener('click', () => { cuidados.dataset.atual = i; opcoes.forEach((o) => o.setAttribute('aria-pressed', o === b)); }));

/* Consulta: cada resposta entra na mensagem */
const recado = $('[data-recado]');
function frase() {
  const { quem, cuidado, onde } = Object.fromEntries(new FormData(recado));
  let t = `Oi, Celina! Quero uma consulta${quem ? ' ' + quem : ''}.`;
  if (cuidado) t += cuidado === 'NS' ? ' Ainda não sei explicar o cuidado e preciso de ajuda.' : ` É sobre ${cuidado}.`;
  if (onde) t += ` Prefiro atendimento ${onde}.`;
  return t;
}
const escrever = () => { $('[data-frase]').textContent = frase(); };
recado.addEventListener('change', escrever); addEventListener('pageshow', escrever);
recado.addEventListener('submit', (e) => { e.preventDefault(); zap(frase()); });

/* Pedido de ligação */
const ligar = $('[data-ligar]'), recebido = $('[data-recebido]');
const regras = { nome: (v) => v.trim().length > 1, fone: (v) => /^\d{10,11}$/.test(v.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '')) };
function conferir(n) { const c = ligar[n], ok = regras[n](c.value); c.setAttribute('aria-invalid', !ok); $(`#e-${n}`).hidden = ok; return ok; }
for (const n in regras) ligar[n].addEventListener('input', () => ligar[n].getAttribute('aria-invalid') === 'true' && conferir(n));
ligar.addEventListener('submit', (e) => {
  e.preventDefault();
  const ruins = Object.keys(regras).filter((n) => !conferir(n));
  if (ruins.length) return ligar[ruins[0]].focus();
  const novo = (t, x, o) => Object.assign(document.createElement(t), { textContent: x }, o);
  const corrigir = novo('button', 'Voltar ao formulário', { type: 'button', className: 'corrigir', onclick: () => { recebido.hidden = true; ligar.hidden = false; ligar.nome.focus(); } });
  recebido.replaceChildren(novo('h3', 'É assim que o pedido funciona'), novo('p', 'No site pronto, o WhatsApp abre com nome, telefone e horário já escritos. Nesta demonstração, nada foi enviado nem guardado.'), corrigir);
  ligar.hidden = true; recebido.hidden = false; recebido.focus();
});


/* Barrado: some ao descer, volta ao subir */
const topo = $('[data-topo]'); let antes = scrollY;
addEventListener('scroll', () => { const y = scrollY; if (y > 120 && Math.abs(y - antes) < 6) return; topo.classList.toggle('guardado', y > 120 && y > antes); antes = y; }, { passive: true });

/* Botões do celular: aparecem fora da abertura, da conversa e do rodapé */
const polegar = $('[data-polegar]'), vistos = new Set();
polegar.classList.add('fora');
const olho = new IntersectionObserver((es) => { es.forEach((e) => vistos[e.isIntersecting ? 'add' : 'delete'](e.target)); polegar.classList.toggle('fora', vistos.size > 0); }, { rootMargin: '0px 0px -25% 0px' });
document.querySelectorAll('.sala-texto, #consulta, #ligar, #contato').forEach((e) => olho.observe(e));

/* Artes vivas: peças recortadas da própria ilustração (img/NN-mexe.webp) e desenhos simples por cima */
const peca = (n, w, h, x, y, r, classe, i = 0, pe = y) => `<g class="${classe}" style="--i:${i};transform-box:view-box;transform-origin:${x}px ${pe}px"><svg x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" viewBox="${x - r} ${y - r} ${2 * r} ${2 * r}" style="position:static;overflow:hidden"><image href="img/${n}-mexe.webp" width="${w}" height="${h}"/></svg></g>`;
const coracao = (x, y, s, i, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="sobe" style="--i:${i};--x:${d}px" d="M0 14C-26-6-14-26 0-12 14-26 26-6 0 14z" fill="#DB5A42" stroke="#6B2F26" stroke-width="1.800"/></g>`;
const vapor = (x, y, i, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="vapor" style="--i:${i}" d="M0 0c-9-14-5-24 1-36s4-22-2-36" fill="none" stroke="#FFFBEE" stroke-width="7" stroke-linecap="round"/></g>`;
const petala = (x, y, s, i, q) => `<g transform="translate(${x} ${y}) scale(${s * 1.35})"><g class="cai" style="--i:${i};--y:${Math.round(q / 1.35)}px"><g fill="#F6C84F" stroke="#8A5A1C" stroke-width="1.300">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-9" rx="5.500" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle r="4" fill="#C9762B"/></g></g>`;
const FLORES = [[800, 173, 52], [1191, 304, 49], [1290, 407, 72], [1348, 519, 48], [1304, 902, 48], [1220, 1002, 76], [1120, 1076, 56], [800, 1160, 52], [510, 1091, 51], [397, 1017, 74], [302, 911, 50], [270, 477, 51], [340, 370, 74], [440, 282, 54]];
const GESTOS = {
  '01': [1600, 1067, () => peca('01', 1600, 1067, 338, 936, 130, 'respira', 0, 992) + peca('01', 1600, 1067, 925, 199, 30, 'bate', .2) + coracao(870, 590, 1.6, .1, -26) + coracao(910, 600, 1.2, .5, 30) + coracao(850, 600, 1.35, .95, 8)],
  '02': [1600, 1600, () => [[960, 430, 1.7, 0, 420], [1130, 560, 1.5, .25, 400], [1290, 590, 1.9, .5, 330], [1400, 560, 1.5, .1, 420], [1220, 540, 1.4, .8, 480], [860, 300, 1.6, .6, 480], [1470, 600, 1.7, .9, 330]].map((p) => petala(...p)).join('')],
  '03': [1600, 1067, () => vapor(800, 524, 0, 1.15) + vapor(836, 520, .3, 1.35) + vapor(872, 524, .6, 1.15) + vapor(818, 520, .9, 1.25) + vapor(856, 522, 1.2, 1.25)],
  '04': [1600, 1067, () => [[340, 0], [362, .35], [350, .8], [1268, .2], [1290, .55], [1278, 1]].map(([x, i]) => vapor(x, 760, i, 1.1)).join('')],
  '05': [1600, 1333, () => FLORES.map(([x, y, r], i) => peca('05', 1600, 1333, x, y, r, 'abre', i * .11)).join('')],
  '06': [1600, 1067, () => peca('06', 1600, 1067, 1461, 784, 27, 'bate') + coracao(1440, 700, 1.3, .2, -22) + coracao(1478, 706, 1.05, .6, 20) + coracao(1455, 700, 1.15, 1, 0)],
};
/* ?animar no endereço mostra o movimento mesmo com as animações do sistema desligadas (só para prévia) */
const previa = new URLSearchParams(location.search).has('animar');
document.documentElement.classList.toggle('animar', previa);
if (previa || !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  /* as peças só carregam quando a arte está chegando na tela */
  const perto = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target: a }) => {
    if (!isIntersecting) return;
    perto.unobserve(a);
    const [w, h, desenho] = GESTOS[a.dataset.arte] || [];
    if (desenho) a.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${desenho()}</svg>`);
    let fim;
    const viver = () => { if (a.classList.contains('viva')) return; a.classList.add('viva'); clearTimeout(fim); fim = setTimeout(() => a.classList.remove('viva'), 3300); };
    a.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && viver());
    a.addEventListener('click', viver);
  }), { rootMargin: '300px' });
  document.querySelectorAll('[data-arte]').forEach((a) => perto.observe(a));
}
