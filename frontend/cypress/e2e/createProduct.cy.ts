describe('Products - create', () => {
  it('navega para Products, cria produto e abre o editor', () => {
    cy.intercept('GET', '**/api/production-plan*').as('getPlan');
    cy.intercept('GET', '**/api/products*').as('getProducts');
    cy.intercept('POST', '**/api/products').as('postProduct');

    cy.visit('/');

    // app abre no Production Plan
    cy.wait('@getPlan');

    cy.contains('span.MuiListItemText-primary', 'Products').click(); 
    cy.wait('@getProducts');

    // abre dialog de criação
    cy.contains('button', 'New').click();
    cy.contains('h2', 'New product').should('be.visible');

    cy.contains('label', 'Code').parent().find('input').type('P999');
    cy.contains('label', 'Name').parent().find('input').type('Product Cypress');
    cy.contains('label', 'Unit price').parent().find('input').clear().type('10');

    cy.contains('button', 'Save').click();

    cy.wait('@postProduct').its('response.statusCode').should('be.oneOf', [200, 201]); 

    // após criar, seu código abre o ProductEditDialog
    cy.contains('h2', 'Edit product').should('be.visible');
  });
});
