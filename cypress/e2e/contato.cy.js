/// <reference types="cypress" />

const NUMERO = "https://wa.me/5511943562195?text=";

// Cada endereço de canal escreve a origem na mensagem do WhatsApp.
const CANAIS = [
  { caminho: "/", mensagem: "Olá! Vi o site da Kova e quero conversar." },
  { caminho: "/insta", mensagem: "Olá! Vi o site da Kova pelo Instagram e quero conversar." },
  { caminho: "/whats", mensagem: "Olá! Vi o site da Kova pelo link do WhatsApp e quero conversar." },
];

describe("Contato pelo WhatsApp", () => {
  CANAIS.forEach(({ caminho, mensagem }) => {
    it(`em ${caminho}, os dois links levam ao número e à mensagem certos`, () => {
      cy.visit(caminho);
      cy.get('a[href*="wa.me"]')
        .should("have.length", 2)
        .each((link) => {
          expect(decodeURIComponent(link.attr("href"))).to.equal(NUMERO + mensagem);
          expect(link.attr("target")).to.equal("_blank");
        });
    });
  });

  it("o botão flutuante some quando o contato do rodapé aparece", () => {
    cy.visit("/");
    cy.get(".whats-flutuante").should("not.have.attr", "inert");
    cy.get("#contato").scrollIntoView();
    cy.get(".whats-flutuante").should("have.attr", "inert");
  });
});
