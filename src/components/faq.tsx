import { useEffect, useRef } from "react";

type Item = { pergunta: string; resposta: string };

const FAZEMOS: Item[] = [
  { pergunta: "Vocês atendem só a área da saúde?", resposta: "Sim. Trabalhamos só com saúde e consultamos as regras de divulgação do conselho de cada profissão antes de escrever." },
  { pergunta: "Vocês fazem o site inteiro?", resposta: "Sim. Escrevemos os textos a partir do que você conta, montamos a estrutura e entregamos o site pronto para computador e celular. Você revisa e aprova." },
  { pergunta: "O que é um link na bio?", resposta: "É uma página curta para o seu perfil do Instagram, com contatos e botões em um lugar só." },
  { pergunta: "Preciso chegar com tudo definido?", resposta: "Não. Pode mandar do jeito que está, a gente organiza com você." },
  { pergunta: "Dá para ter botão de agendamento?", resposta: "Sim. Ele pode levar ao seu WhatsApp ou à agenda online que você já usa." },
];

const NAO_FAZEMOS: Item[] = [
  { pergunta: "Vocês falam em nome do conselho?", resposta: "Não. Escrevemos seguindo a norma e você aprova tudo antes de publicar. Em caso de dúvida, a palavra final é do seu conselho regional." },
  { pergunta: "Vocês garantem mais clientes?", resposta: "Não. Um site claro facilita o contato de quem procura você, mas ninguém pode garantir quantas pessoas vão chamar." },
  { pergunta: "Vocês publicam antes e depois ou promessa de cura?", resposta: "Não. Mesmo quando o conselho permite imagens com condições, preferimos explicar o atendimento sem prometer resultado." },
  { pergunta: "Vocês criam depoimentos?", resposta: "Não. Só entram avaliações reais, de quem já foi atendido por você." },
  { pergunta: "Vocês cuidam do Instagram ou de anúncios?", resposta: "Não. Nosso trabalho é o site e o link na bio." },
];

function Coluna({ titulo, itens, className }: { titulo: string; itens: Item[]; className: string }) {
  return (
    <div className={className}>
      <h3 className="mb-3.5 text-[26px] leading-normal font-semibold tracking-[-.015em]">{titulo}</h3>
      {itens.map((item) => (
        <details key={item.pergunta} className="faq-item border-b border-tinta/15">
          <summary className="flex cursor-pointer items-center justify-between gap-5 py-[19px] text-[19px] leading-[1.35] font-medium transition-colors hover:text-musgo">
            {item.pergunta}
            {/* chevron do K */}
            <svg aria-hidden viewBox="0 0 24 24" className="faq-seta size-5 shrink-0 fill-none stroke-musgo stroke-4">
              <path d="M17 3 8 12l9 9" />
            </svg>
          </summary>
          <p className="pr-5 pb-[22px] leading-normal text-ardosia md:pr-11">{item.resposta}</p>
        </details>
      ))}
    </div>
  );
}

export default function Faq() {
  const ref = useRef<HTMLElement>(null);

  // as respostas começam fechadas e se recolhem quando a pessoa sai da seção
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      const abertas = el.querySelectorAll<HTMLDetailsElement>("details[open]");
      if (e.isIntersecting || !abertas.length) return;
      const antes = el.offsetHeight;
      el.classList.add("sem-transicao");
      abertas.forEach((d) => { d.open = false; });
      const diferenca = el.offsetHeight - antes;
      // onde o navegador não segura a posição sozinho (Safari), evita que a página pule
      if (e.boundingClientRect.top < 0 && !CSS.supports("overflow-anchor", "auto")) window.scrollBy({ top: diferenca, behavior: "instant" });
      requestAnimationFrame(() => el.classList.remove("sem-transicao"));
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="duvidas" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:pb-28">
      <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-.025em] md:text-[44px]">
        O que a Kova faz
        <br />e o que não faz.
      </h2>
      <div className="mt-9 grid md:mt-14 md:grid-cols-2">
        <Coluna titulo="Fazemos" itens={FAZEMOS} className="pb-11 md:pr-14 md:pb-0" />
        <Coluna titulo="Não fazemos" itens={NAO_FAZEMOS} className="border-t-[3px] border-musgo pt-10 md:border-t-0 md:border-l-[3px] md:pt-0 md:pl-14" />
      </div>
    </section>
  );
}
