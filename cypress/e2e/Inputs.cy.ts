describe('Input fields Practice', () => {
    it('Input fields', () => {
        cy.visit('/basic/inputs')
        cy.get('[data-testid="username-input"]').should('be.enabled').type('Testuser Name')
        cy.get('[data-testid="username-result"]').should('have.text', 'You entered: Testuser Name')
        cy.get('[data-testid="email-input"]').should('be.enabled').type('testuser@example.com')
        cy.get('[data-testid="result-email"]').should('have.text', 'testuser@example.com')
        cy.get('[data-testid="password-input"]').should('be.enabled').type('TestPassword123')
        cy.get('[data-testid="result-password"]').should('have.text', '••••••••')
        cy.get('[data-testid="number-input"]').should('be.enabled').type('114477')
        cy.get('[data-testid="result-number"]').should('have.text', '114477')
        cy.get('[data-testid="date-input"]').should('be.enabled').type('2026-11-29')
        cy.get('[data-testid="result-date"]').should('have.text', '2026-11-29')
        cy.get('[data-testid="range-input"]').then(($el) => {
            const range = $el[0] as HTMLInputElement
            const setter = Object.getOwnPropertyDescriptor(
                window.HTMLInputElement.prototype,
                'value'
            )?.set

            if (!setter) throw new Error('Could not find the native input value setter')

            setter.call(range, '75')
            range.dispatchEvent(new Event('input', { bubbles: true }))
            range.dispatchEvent(new Event('change', { bubbles: true }))
        })
        cy.get('[data-testid="result-range"]').should('have.text', '75')
    })
})


