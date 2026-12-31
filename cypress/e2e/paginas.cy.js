/// <reference types="cypress" />

// O título é conferido porque o servidor devolve a página inicial, com 200, para um endereço que não existe.
const PAGINAS = [
  { caminho: "/", titulo: "Criação de sites para profissionais da saúde" },
  { caminho: "/privacidade", titulo: "Privacidade e cookies" },
  { caminho: "/demonstracoes/psicologia/", titulo: "psicóloga" },
  { caminho: "/demonstracoes/odontopediatria/", titulo: "dentista de criança" },
  { caminho: "/demonstracoes/fisioterapia/", titulo: "Fisioterapeuta" },
  { caminho: "/demonstracoes/enfermagem/", titulo: "enfermagem em casa" },
];

const TELAS = [
  { nome: "celular", largura: 375, altura: 667 },
  { nome: "computador", largura: 1280, altura: 800 },
];

describe("Páginas", () => {
  PAGINAS.forEach(({ caminho, titulo }) => {
    TELAS.forEach(({ nome, largura, altura }) => {
      it(`${caminho} abre no ${nome} sem rolagem lateral`, () => {
        cy.viewport(largura, altura);
        cy.visit(caminho);
        cy.title().should("include", titulo);
        cy.get("h1").should("have.length", 1).and("be.visible");
        cy.document().then((doc) => {
          expect(doc.documentElement.scrollWidth).to.be.at.most(largura);
        });
      });
    });
  });
});
