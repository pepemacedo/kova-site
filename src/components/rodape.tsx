import Monograma from "@/components/monograma";
import { WHATSAPP } from "@/contato";

const CANAIS = [
  { nome: "WhatsApp", valor: "(11) 94356-2195", href: WHATSAPP, externo: true },
  { nome: "E-mail", valor: "kovatecnologias@outlook.com", href: "mailto:kovatecnologias@outlook.com", externo: false },
];
const INSTAGRAM = "https://www.instagram.com/tech.kova";
const ANO = new Date().getFullYear();
const mostraAno = (el: HTMLSpanElement | null) => {
  if (el) el.textContent = `© ${ANO}`;
};

export default function Rodape() {
  return (
    <footer id="contato" className="rodape relative isolate flex min-h-svh flex-col overflow-hidden bg-musgo px-5 pt-24 pb-6 text-osso md:px-14 md:pt-14 md:pb-7">
      {/* chevron do K, gigante */}
      <svg aria-hidden viewBox="0 0 100 200" className="absolute top-[4%] -right-[60%] -z-10 h-4/5 overflow-visible md:-top-[8%] md:-right-[6%] md:h-[116%]">
        <path d="M92 0 22 100l70 100" fill="none" stroke="#435C4D" strokeWidth="38" strokeMiterlimit="10" />
      </svg>

      <h2 className="-ml-[.05em] text-[16.6vw] leading-[1.12] whitespace-nowrap font-semibold tracking-[-.05em] md:text-[clamp(72px,min(14.2vw,20svh),210px)]">
        Vamos criar
        <br />seu site?
      </h2>
      <a href="#inicio" aria-label="Voltar ao início" className="group absolute top-[calc(120px+37.2vw)] right-5 grid size-[52px] place-items-center rounded-full border-[1.5px] border-osso transition-colors duration-300 hover:bg-osso hover:text-tinta md:top-14 md:right-14">
        <svg aria-hidden viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current stroke-2 transition-transform duration-300 group-hover:-translate-y-1">
          <path d="M12 20V4m-7 7 7-7 7 7" />
        </svg>
      </a>

      <div className="mt-auto pt-28 md:pt-12">
        <p className="text-[20px] leading-[1.35]">Mande uma mensagem contando sua profissão e o que você precisa. Pode ser do jeito que está.</p>
        <ul className="mt-6 border-t border-osso/35">
          {CANAIS.map((c) => (
            <li key={c.nome} className="border-b border-osso/35 last:border-b-0">
              <a href={c.href} target={c.externo ? "_blank" : undefined} rel="noopener" className="canal">
                <svg aria-hidden viewBox="0 0 24 24" className="canal-seta">
                  <path d="m8 3 9 9-9 9" />
                </svg>
                <span className="canal-nome">{c.nome}</span>
                <span className="canal-valor">{c.valor}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4 border-t border-osso/35 pt-5 text-[16px]">
        <a href="#inicio" className="flex w-full items-center gap-3 font-semibold sm:w-auto">
          <Monograma className="size-[34px]" />
          Kova Technologies
        </a>
        <span>Jundiaí - SP</span>
        <a href={INSTAGRAM} target="_blank" rel="noopener" className="group flex items-center gap-2.5">
          <svg aria-hidden viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current stroke-2 transition-transform duration-300 group-hover:-rotate-8 group-hover:scale-110">
            <rect x="3" y="3" width="18" height="18" rx="5.2" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.3" cy="6.7" r="1.2" className="fill-current stroke-none" />
          </svg>
          <span className="sr-only">Instagram </span>
          <span className="link-traco">@tech.kova</span>
        </a>
        <a href="/privacidade" className="link-traco">Privacidade e cookies</a>
        {/* O HTML guarda o ano do último build; aqui ele é atualizado sem acusar diferença na virada do ano. */}
        <span ref={mostraAno} suppressHydrationWarning>© {ANO}</span>
      </div>
    </footer>
  );
}
