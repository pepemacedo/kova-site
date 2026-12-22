const PRODUTOS = [
  { nome: "Site completo", texto: "Mostra quem você é, o que atende, onde fica e como marcar. Funciona no computador e no celular." },
  { nome: "Link na bio", texto: "Uma página curta para o link do seu perfil no Instagram, com WhatsApp, endereço e agenda em um lugar só." },
];
const PASSOS = [
  { nome: "Você manda suas ideias", texto: "Texto, áudio, foto ou rascunho. Pode ser do jeito que está." },
  { nome: "A gente escreve e monta", texto: "Cuidamos dos textos e do visual, seguindo as regras do seu conselho." },
  { nome: "Você aprova", texto: "Nada é publicado sem o seu ok. Depois é só divulgar." },
];

/** O que a Kova entrega e como é o processo, em linguagem simples. */
export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-4 pb-20 md:pt-6 md:pb-32">
      <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-.025em] text-balance md:text-[44px]">Você conta como trabalha.<br />A gente cria o site.</h2>

      <div className="mt-10 grid gap-9 md:mt-14 md:grid-cols-2 md:gap-14">
        {PRODUTOS.map((p) => (
          <div key={p.nome} className="border-t-[3px] border-musgo pt-5">
            <h3 className="text-[26px] leading-tight font-semibold tracking-[-.015em]">{p.nome}</h3>
            <p className="mt-2.5 max-w-[44ch] text-ardosia">{p.texto}</p>
          </div>
        ))}
      </div>

      <ol className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-10">
        {PASSOS.map((p, i) => (
          <li key={p.nome} className="grid grid-cols-[44px_1fr] gap-x-4 md:block">
            <span aria-hidden className="passo">{i + 1}</span>
            <div className="md:mt-5">
              <h3 className="text-[20px] leading-[1.3] font-semibold tracking-[-.01em]">{p.nome}</h3>
              <p className="mt-1.5 text-ardosia">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
