# Kova Technologies: protótipo do site

Página da Kova Technologies, que faz sites e links de bio para quem cuida de pessoas.
Feita em React + TypeScript + Tailwind CSS 4 (Vite), com desenvolvimento assistido por IA (Claude Code).

## Destaques
- **Cortina dividida, "ideias soltas → site pronto":** à esquerda da linha, post-its e rabiscos; quando a linha passa, cada ideia voa para o seu lugar e forma um site organizado. Animação por `requestAnimationFrame`, sem re-render do React.
- **Parede 3D do portfólio:** colunas de miniaturas de site em um plano inclinado com CSS 3D, sempre em movimento e com botão de pausa.
- **Identidade da marca:** paleta Tinta, Ardósia, Musgo, Pedra e Osso; Fira Sans; sem degradê nem brilho; sombras em camadas.
- **Acessibilidade:** controle por teclado na cortina, respeito a "reduzir movimento" nas entradas, contraste conferido.

## Rodar
    npm install
    npm run dev

## Checagens
- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Estrutura
- `src/App.tsx`: página
- `src/components/integra/hero-cortina-dividida.tsx`: cortina
- `src/components/integra/hero-parede-3d.tsx`: parede 3D
- `src/components/reveal.tsx`: aparecer ao rolar
- `src/index.css`: tokens da marca e animações

Os cartões do portfólio são exemplos ilustrativos, não projetos de clientes.
