/// <reference types="cypress" />

const PAGINAS = ["/", "/privacidade"];
const TELAS = [
  { nome: "celular", largura: 375, altura: 667 },
  { nome: "computador", largura: 1280, altura: 800 },
];

// Roda o axe na página e reprova problemas graves ou críticos.
// Isso cobre só o que dá para checar por máquina; não substitui o teste com teclado e leitor de tela.
function conferirAcessibilidade() {
  cy.readFile("node_modules/axe-core/axe.min.js").then((codigo) => {
    cy.window().then((win) => {
      win.eval(codigo);
      return win.axe.run(win.document, { resultTypes: ["violations"] });
    }).then(({ violations }) => {
      const graves = violations
        .filter((v) => ["serious", "critical"].includes(v.impact))
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
      expect(graves, "problemas graves de acessibilidade").to.deep.equal([]);
    });
  });
}

// O texto entra com fade. No meio dele o axe mede um contraste que não é o final e acusa erro que não existe.
function esperarAnimacoes() {
  cy.document().should((doc) => {
    const emAndamento = doc
      .getAnimations()
      .filter((a) => a.playState === "running" && Number.isFinite(a.effect.getComputedTiming().endTime));
    expect(emAndamento, "animações de entrada em andamento").to.have.length(0);
  });
}

describe("Acessibilidade", () => {
  PAGINAS.forEach((caminho) => {
    TELAS.forEach(({ nome, largura, altura }) => {
      it(`${caminho} no ${nome} não tem problema grave`, () => {
        cy.viewport(largura, altura);
        cy.visit(caminho);
        cy.get("h1").should("be.visible");
        esperarAnimacoes();
        conferirAcessibilidade();
      });
    });
  });
});
