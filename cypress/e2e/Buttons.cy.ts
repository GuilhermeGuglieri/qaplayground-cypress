describe('Buttons Practice', () => {
  it('Buttons', () => {
    cy.visit('/basic/buttons')
    cy.get('.secondary').should('be.enabled').click()
    cy.get('[data-testid="button-result"]').should('have.text', 'Button clicked')
    cy.get('button').contains('Primary action').should('be.enabled').click()
    cy.get('[data-testid="button-result"]').should('have.text', 'Primary button clicked')
    cy.get('[disabled=""]').should('be.disabled')
    cy.get('button').contains('Double click me').should('be.enabled').dblclick()
    cy.get('[data-testid="button-result"]').should('have.text', 'Double click detected')
    cy.get('button').contains('Right click me').should('be.enabled').rightclick()
    cy.get('[data-testid="button-result"]').should('have.text', 'Right click detected')
  })
})
