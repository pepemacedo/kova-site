/* Demonstração da Kova: nenhum botão envia dados nem abre conversa. */
window.avisar = (() => {
  const el = document.createElement('div');
  el.className = 'kova-aviso'; el.setAttribute('role', 'status'); document.body.append(el);
  let relogio;
  return (texto) => { el.textContent = texto; el.classList.add('on'); clearTimeout(relogio); relogio = setTimeout(() => el.classList.remove('on'), 5500); };
})();
window.zap = (mensagem) => window.avisar(`Esta é uma demonstração, nada foi enviado. No site pronto, o WhatsApp abre com: “${mensagem}”`);
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-zap], [data-avisar]');
  if (b) b.dataset.zap ? window.zap(b.dataset.zap) : window.avisar(b.dataset.avisar);
});
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });
