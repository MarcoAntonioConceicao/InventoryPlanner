describe('Raw Materials - crud', () => {
  it('cria uma raw material', () => {
    cy.intercept('GET', '**/api/raw-materials*').as('getRawMaterials');
    cy.intercept('POST', '**/api/raw-materials').as('postRawMaterial');

    cy.visit('/');
    cy.contains('span.MuiListItemText-primary', 'Raw Materials').click();
    cy.wait('@getRawMaterials');

    cy.contains('button', 'New').click();
    cy.contains('h2', 'New raw material').should('be.visible');

    cy.contains('label', 'Code').parent().find('input').type('RM999');
    cy.contains('label', 'Name').parent().find('input').type('Steel');
    cy.contains('label', 'Stock quantity').parent().find('input').clear().type('100');

    cy.contains('button', 'Save').click();
    cy.wait('@postRawMaterial').its('response.statusCode').should('be.oneOf', [200, 201]); // [web:12]
  });
});
