import { useState } from "react";
import BordaViva from "@/components/integra/borda-viva";

type Profissao = {
  nome: string;
  norma: string;
  fonte: string;
  assinatura: string[];
  /** frase que a norma barra, como a Kova escreveria e o motivo */
  evita: string;
  escreve: string;
  porque: string;
};

/**
 * Resumo conferido nas normas em dezembro de 2026. As regras mudam: conferir antes de alterar ou somar profissões.
 * Nutrição ficou de fora porque o código novo (CFN 856/2026) só passa a valer em janeiro de 2027.
 */
const PROFISSOES: Profissao[] = [
  {
    nome: "Medicina",
    norma: "Resolução CFM 2.336/2023",
    fonte: "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2336_2023.pdf",
    assinatura: ["Nome Sobrenome", "Médica, CRM-SP 000000", "Cardiologista, RQE 00000"],
    evita: "Especialista em coração",
    escreve: "Cardiologista, com o RQE sempre ao lado",
    porque: "O CFM só aceita anunciar especialidade registrada, com o número do RQE.",
  },
  {
    nome: "Odontologia",
    norma: "Código de Ética Odontológica",
    fonte: "https://website.cfo.org.br/wp-content/uploads/2018/03/codigo_etica.pdf",
    assinatura: ["Nome Sobrenome", "Cirurgião-dentista", "CRO-SP 00000"],
    evita: "Clareamento com 50% de desconto",
    escreve: "Clareamento com avaliação do dentista",
    porque: "O CFO não aceita preço nem forma de pagamento na propaganda.",
  },
  {
    nome: "Fisioterapia",
    norma: "Resolução COFFITO 424/2013",
    fonte: "https://www.legisweb.com.br/legislacao/?id=257114",
    assinatura: ["Nome Sobrenome", "Fisioterapeuta", "CREFITO-3 000000-F"],
    evita: "Fim da dor em 5 sessões",
    escreve: "Avaliação e plano de tratamento para o seu caso",
    porque: "O COFFITO proíbe prometer terapia infalível.",
  },
  {
    // garantia de resultado: vedada na Resolução 599/2018 (art. 56) e na 856/2026 (art. 69, § 6º), que passa a valer em 23/01/2027. Trocar o link nessa data.
    nome: "Nutrição",
    norma: "Código de Ética do Nutricionista",
    fonte: "https://cfn.org.br/wp-content/uploads/resolucoes/Res_599_2018.html",
    assinatura: ["Nome Sobrenome", "Nutricionista", "CRN-3 00000"],
    evita: "Emagreça com resultado garantido",
    escreve: "Acompanhamento nutricional para o seu objetivo",
    porque: "O CFN veda alegar garantia dos resultados.",
  },
  {
    nome: "Psicologia",
    norma: "Código de Ética do Psicólogo",
    fonte: "https://site.cfp.org.br/wp-content/uploads/2012/07/codigo-de-etica-psicologia.pdf",
    assinatura: ["Nome Sobrenome", "Psicóloga", "CRP 06/000000"],
    evita: "Vença a ansiedade de vez",
    escreve: "Psicoterapia para adultos, presencial e online",
    porque: "O CFP não permite previsão taxativa de resultados.",
  },
  {
    nome: "Fonoaudiologia",
    norma: "Resolução CFFa 640/2021",
    fonte: "https://www.fonoaudiologia.org.br/Codigo_de_Etica/2021/12/codigo-de-etica-fonoaudiologia-2021.pdf",
    assinatura: ["Nome Sobrenome", "Fonoaudióloga", "CRFa 2-00000"],
    evita: "Sorteio de uma avaliação",
    escreve: "Avaliação de fala, voz e audição",
    porque: "O CFFa não permite anunciar preço, desconto nem sorteio de atendimento.",
  },
  {
    nome: "Terapia ocupacional",
    norma: "Resolução COFFITO 425/2013",
    fonte: "https://www.normasbrasil.com.br/norma/resolucao-425-2013_257116.html",
    assinatura: ["Nome Sobrenome", "Terapeuta ocupacional", "CREFITO-3 00000-TO"],
    evita: "Técnica infalível para crianças",
    escreve: "Terapia ocupacional para as atividades do dia a dia",
    porque: "O COFFITO proíbe divulgar terapia infalível ou sem eficácia comprovada.",
  },
];

/** Escolha a profissão e veja o que muda no site. */
export default function Conselhos() {
  const [i, setI] = useState(0);
  const p = PROFISSOES[i];

  return (
    <section id="conselhos" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:pb-32">
      <div className="grid gap-5 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-14">
        <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-.025em] text-balance md:text-[44px]">A gente consulta as regras do seu conselho.</h2>
        <p className="text-ardosia">Cada profissão da saúde tem um conselho que define o que pode ser divulgado. Consultamos a norma da sua profissão antes de escrever, e você confere e aprova tudo antes de publicar.</p>
      </div>

      <div className="mt-10 grid md:mt-16 md:grid-cols-[1fr_1.25fr]">
        <fieldset className="conselhos-lista flex flex-wrap gap-x-6 gap-y-1 pb-7 md:block md:pb-0" style={{ ["--i" as string]: i }}>
          <legend className="sr-only">Escolha a sua profissão</legend>
          {PROFISSOES.map((item, k) => (
            <label key={item.nome} className="conselhos-item">
              <input type="radio" name="profissao" className="sr-only" checked={k === i} onChange={() => setI(k)} />
              <span>{item.nome}</span>
            </label>
          ))}
        </fieldset>

        <div className="conselhos-folha relative isolate" style={{ ["--i" as string]: i }}>
          {/* chevron do K atrás do vidro: a ponta indica a profissão escolhida */}
          <svg aria-hidden viewBox="0 0 100 200" preserveAspectRatio="none" className="conselhos-k">
            <path d="M100 0H56L0 100l56 100h44L50 100z" fill="currentColor" />
          </svg>
          <div aria-hidden className="conselhos-vidro" />
          <BordaViva key={`borda-${p.nome}`} cor="#4E6A59" raio={28} tremor={9} modo="assenta" />
          <div key={p.nome} aria-live="polite" className="conselhos-troca relative grid min-h-[620px] min-[380px]:min-h-[570px] content-between gap-9 p-6 md:min-h-[580px] lg:min-h-[474px] md:p-11">
            <div>
              <p className="text-[16px] text-ardosia">Quem assina o site</p>
              <p className="mt-2 text-[26px] leading-[1.25] font-semibold tracking-[-.015em]">{p.assinatura[0]}</p>
              {p.assinatura.slice(1).map((l) => <p key={l} className="text-[20px] leading-[1.4]">{l}</p>)}
            </div>
            <dl className="grid gap-6 sm:grid-cols-2 sm:gap-9 md:grid-cols-1 md:gap-6 lg:grid-cols-2 lg:gap-9">
              <div>
                <dt className="text-[16px] text-ardosia">Em vez de</dt>
                <dd className="mt-1.5 font-mao text-[29px] leading-[1.15]"><s className="conselhos-risco">{p.evita}</s></dd>
              </div>
              <div>
                <dt className="text-[16px] text-ardosia">A gente escreve</dt>
                <dd className="mt-1.5 text-[23px] leading-[1.25] font-semibold tracking-[-.015em] text-musgo">{p.escreve}</dd>
              </div>
            </dl>
            <p className="text-[16px] leading-normal text-ardosia">
              {p.porque} <a href={p.fonte} target="_blank" rel="noopener" className="link-traco">{p.norma}</a>
            </p>
          </div>
        </div>
      </div>
      <p className="mt-6 text-[16px] text-ardosia md:ml-[44.5%]">Sua profissão não está aqui? Estudamos a norma do seu conselho antes de escrever.</p>
    </section>
  );
}
