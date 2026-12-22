/* Lívia Sampaio: demonstração da Kova, profissional fictícia.
   As duas formas são duas pessoas na mesma sala: uma muda conforme a frase, a outra acompanha. */
const FALAS = [
  ['Sem saber por onde começar', '“Não sei por onde começar.”', 'Pode começar por aí mesmo. A primeira conversa serve para isso.'],
  ['Com muita coisa na cabeça', '“É tanta coisa que nem sei separar.”', 'Não precisa separar antes. A gente olha para uma de cada vez.'],
  ['Achando que é bobagem', '“Acho que nem é motivo para terapia.”', 'Se está ocupando espaço em você, já é assunto.'],
  ['Sem vontade de falar', '“Hoje eu não queria falar muito.”', 'Tudo bem ficar um pouco em silêncio. O horário continua sendo seu.'],
];
const sala = document.querySelector('[data-sala]'), fala = document.querySelector('[data-fala]'), resposta = document.querySelector('[data-resposta]');
const falas = fala.parentElement, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
let troca;
const botoes = FALAS.map(([rotulo], n) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = rotulo; b.setAttribute('aria-pressed', n === 0);
  b.addEventListener('click', () => mostrar(n));
  document.querySelector('[data-escolhas]').append(b);
  return b;
});
function mostrar(n) {
  if (sala.dataset.n === String(n)) return;
  sala.dataset.n = n;
  botoes.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  falas.classList.add('troca');
  clearTimeout(troca);
  troca = setTimeout(() => { fala.textContent = FALAS[n][1]; resposta.textContent = FALAS[n][2]; falas.classList.remove('troca'); }, calmo ? 0 : 260);
}
