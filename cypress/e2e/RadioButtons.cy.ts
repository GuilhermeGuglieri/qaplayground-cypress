describe('Radio Buttons Practice', () => {
  it('Radio Buttons', () => {
    cy.visit('/basic/radio-buttons')
    cy.get('.result').should('have.text', 'Selected browser: none')
    cy.get('input[type="radio"][value="Chrome"]').should('be.enabled').check().should('be.checked')
    cy.get('input[type="radio"][value="Firefox"]').should('be.enabled').should('not.be.checked')
    cy.get('.result').should('have.text', 'Selected browser: Chrome')
    cy.get('input[type="radio"][value="Firefox"]').should('be.enabled').check().should('be.checked')
    cy.get('input[type="radio"][value="Chrome"]').should('be.enabled').should('not.be.checked')
    cy.get('.result').should('have.text', 'Selected browser: Firefox')
    cy.get('input[type="radio"][value="Safari"]').should('be.enabled').check().should('be.checked')
    cy.get('input[type="radio"][value="Firefox"]').should('be.enabled').should('not.be.checked')
    cy.get('.result').should('have.text', 'Selected browser: Safari')
    cy.get('input[type="radio"][value="Internet Explorer"]').should('be.disabled')
  }),
  it('Radio Buttons error ', () => {
    cy.visit('/basic/radio-buttons')
    cy.get('.result').should('have.text', 'Selected browser: none')
    cy.get('input[type="radio"][value="Chrome"]').should('be.enabled').check().should('be.checked')
    cy.get('input[type="radio"][value="Firefox"]').should('be.enabled').should('be.checked')
  })
})

