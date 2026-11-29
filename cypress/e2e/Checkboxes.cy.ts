describe('Checkboxes Practice', () => {
    it('Checkboxes', () => {
        cy.visit('basic/checkboxes')
        cy.get(':nth-child(1) > input').should('be.enabled').check().should('be.checked')
        cy.contains('Newsletter: checked').should('be.visible')
        cy.get(':nth-child(2) > input').should('be.enabled').check().should('be.checked')
        cy.contains('Terms: checked').should('be.visible')
    })
})

