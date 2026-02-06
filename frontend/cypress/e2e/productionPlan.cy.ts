// cypress/e2e/production-plan-refresh.cy.js
describe('Production Plan - refresh', () => {
  it('carrega o plano e faz refresh', () => {
    // espia as chamadas do endpoint real
    cy.intercept('GET', '**/api/production-plan').as('getPlan');

    cy.visit('/');

    // garante que estamos na tela do plano (ou navega até ela)
    cy.contains('span.MuiListItemText-primary', 'Production Plan').click(); // menu do AppLayout [web:50]

    // primeira carga (useEffect dispara fetchProductionPlan)
    cy.wait('@getPlan').its('response.statusCode').should('eq', 200); // assert da resposta [web:12]

    // valida que a tela apareceu (texto do seu ProductionPlanPage)
    cy.contains('Suggested Production').should('be.visible');

    // clica no botão Refresh (texto do botão no seu componente)
    cy.contains('button', 'Refresh').click(); // clicar por texto [web:50]

    // segunda chamada após refresh
    cy.wait('@getPlan').its('response.statusCode').should('eq', 200); // [web:12]
  });
});
