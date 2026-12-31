# Kova Technologies: protótipo do site

Página da Kova Technologies, que cria sites e páginas de link na bio para profissionais da saúde.
Feita em React + TypeScript + Tailwind CSS 4 (Vite), com desenvolvimento assistido por IA (Claude Code).

## Destaques
- **Cortina dividida, "ideias soltas → site pronto":** à esquerda da linha, post-its e rabiscos; quando a linha passa, cada ideia voa para o seu lugar e forma um site organizado. Animação por `requestAnimationFrame`, sem re-render do React.
- **Portfólio em roda:** cards de vidro que giram sozinhos, com arrasto, setas e botão de pausa. Para trocar um exemplo por um site de verdade, preencha `imagem` e `link` em `src/components/portfolio.tsx`.
- **Regras dos conselhos:** a pessoa escolhe a profissão e vê o resumo da norma. Conferir a norma antes de alterar.
- **Identidade da marca:** paleta Tinta, Ardósia, Musgo, Pedra e Osso; Fira Sans; sem degradê nem brilho; sombras em camadas.
- **Acessibilidade:** controle por teclado na cortina, respeito a "reduzir movimento" nas entradas, contraste conferido.

## Rodar
    npm install
    npm run dev

## Checagens
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm test`: testes com Cypress (antes, rode `npm run build` e deixe `npm run preview` aberto em outro terminal)

Os testes ficam em `cypress/e2e` e rodam no GitHub Actions a cada push na `main` e a cada pull request:

| Arquivo | O que confere |
|---|---|
| `contato.cy.js` | número e mensagem do WhatsApp em `/`, `/insta` e `/whats`; botão flutuante |
| `paginas.cy.js` | páginas e demonstrações abrem no celular e no computador, sem rolagem lateral |
| `acessibilidade.cy.js` | nenhum problema grave ou crítico apontado pelo axe na página inicial e na de privacidade |

## Estrutura
- `src/App.tsx`: página
- `src/components/integra/hero-cortina-dividida.tsx`: cortina
- `src/components/portfolio.tsx`: cards giratórios
- `src/components/conselhos.tsx`: regras por profissão
- `src/components/integra/borda-viva.tsx`: borda animada (crédito em `THIRD_PARTY_NOTICES.md`)
- `src/components/navbar.tsx`: navbar retrátil
- `src/components/faq.tsx`: dúvidas, o que fazemos e o que não fazemos
- `src/components/rodape.tsx`: rodapé e contato
- `src/components/reveal.tsx`: aparecer ao rolar
- `src/index.css`: tokens da marca e animações

Domínio: https://kovatechnologies.com.br (se mudar, atualize `index.html`, `public/robots.txt` e `public/sitemap.xml`).

No portfólio, os sites de Caroline Macedo e Nicholas Cason são reais e aparecem com autorização. Os outros são demonstrações fictícias ou cartões ilustrativos.

## Publicar

Hospedado na Cloudflare (plano gratuito). Depois de alterar o site:

```
npm run build
npx wrangler deploy
```

## Endereços por canal

`/insta` e `/whats` mostram a mesma página inicial. No Cloudflare Web Analytics, cada um aparece separado em "Paths". Para criar outro, edite `vite.config.ts` e `src/contato.ts`.

## Texto no HTML

`npm run build` termina com `scripts/prerender.mjs`, que grava o conteúdo da página dentro de `index.html`, `insta.html` e `whats.html`. Assim, buscadores e leitores que não rodam JavaScript encontram o texto. Um componente que use `window` ou `document` precisa fazer isso dentro de `useEffect`.

## Privacidade e segurança

- `privacidade.html`: política de privacidade e cookies. Se o site passar a coletar algo novo, atualize o texto e a data.
- `public/_headers`: cabeçalhos de segurança. Um script de fora só funciona se for liberado ali (e citado na política).
- `public/.well-known/security.txt`: contato para avisar falhas. Renovar a data `Expires` até dezembro de 2027.
- Visitas: Cloudflare Web Analytics, sem cookies, no painel da Cloudflare.
