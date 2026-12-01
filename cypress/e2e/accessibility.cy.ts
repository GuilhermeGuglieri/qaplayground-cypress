describe('Accessibility Tree Practice', () => {

  it('Link selector', () => {
    cy.visit('/locators/accessibility-tree')
    cy.get('[href="#features"]').should('be.visible').click()
    cy.url().should('include', '#features')
    cy.get('[href="#pricing"]').should('be.visible').click()
    cy.url().should('include', '#pricing')
    cy.get('a.a11y-fake-link').should('be.visible').click()
    cy.get('.result').eq(0).should('have.text', 'Careers page coming soon')
    cy.get('span.a11y-fake-link').should('be.visible').click()
    cy.get('.result').eq(0).should('have.text', 'Opening the blog')
    cy.get('[href="#docs"]').should('be.visible').click()
    cy.url().should('include', '#docs')
  }),

  it('Item quantity', () => {
    cy.visit('/locators/accessibility-tree')
    cy.get('.a11y-product').should('have.text', 'Desk lamp, $24')
    cy.get('#_r_0_-quantity').should('have.value', '1').clear().type('5')
    cy.get('.result').eq(0).should('have.text', 'Order: 5 × Desk lamp · Gift wrap: off')
    cy.get('[role="switch"][type="checkbox"]').should('not.be.checked').check()
    cy.get('.result').eq(0).should('have.text', 'Order: 5 × Desk lamp · Gift wrap: on')
  }),

  it('Dismiss notice Button', () => {
    cy.visit('/locators/accessibility-tree')
    cy.get('.a11y-notice > span').should('have.text', 'Your trial ends in 3 days.')
    cy.get('[type="button"][aria-label="Dismiss notice"]').should('be.visible').click()
    cy.get('[aria-labelledby="_r_0_-names-heading"] > .result')
      .should('have.text', 'Notice dismissed')
      .and('be.visible')
  }),

  it('Product card buttons', () => {
    cy.visit('/locators/accessibility-tree')
    cy.contains('h3', 'Flaky tests, explained')
      .closest('article.product-card')
      .find('button.secondary')
      .should('be.visible')
      .click()
    cy.get('.result[role="status"]')
      .eq(1).should('be.visible')
      .and('have.text', 'Opened: Flaky tests, explained')
    cy.contains('h3', 'Reading the Trace Viewer')
      .closest('article.product-card')
      .find('button.secondary')
      .should('be.visible')
      .click()
    cy.get('.result[role="status"]')
      .eq(1).should('be.visible')
      .and('have.text', 'Opened: Reading the Trace Viewer')
    cy.contains('h3', 'Locators that last')
      .closest('article.product-card')
      .find('button.secondary')
      .should('be.visible')
      .click()
    cy.get('.result[role="status"]')
      .eq(1)
      .should('be.visible')
      .and('have.text', 'Opened: Locators that last')
  }),

  it('Contact detail', () => {
    cy.visit('/locators/accessibility-tree')
    cy.get('[aria-labelledby="_r_0_-phone _r_0_-work"][type="tel"]').should('be.visible').type('1122334455')
    cy.get('[aria-labelledby="_r_0_-phone _r_0_-home"][type="tel"]').should('be.visible').type('9988776655')
    cy.get('.settings-actions > button').should('be.visible').click()
    cy.get('.result[role="status"]')
      .eq(1)
      .should('have.text', 'Saved: work phone 1122334455, home phone 9988776655')
    cy.get('[aria-labelledby="_r_0_-email _r_0_-work"][type="email"]').should('be.visible').type('test@testabc.com')
    cy.get('[aria-labelledby="_r_0_-email _r_0_-home"][type="email"]').should('be.visible').type('home@testabc.com')
    cy.get('.settings-actions > button').should('be.visible').click()
    cy.get('.result[role="status"]')
      .eq(1)
      .should('have.text', 'Saved: work phone 1122334455, home phone 9988776655, work email test@testabc.com, home email home@testabc.com')
  }),

  it('Discount code', () => {
    cy.visit('/locators/accessibility-tree')
    cy.get('[placeholder="Discount code"][type="text"]')
      .should('be.visible')
      .type('SAVE10')
    cy.get('.a11y-code > button').should('be.visible').click()
    cy.get('.result[role="status"]')
      .eq(1)
      .should('have.text', 'Code SAVE10 applied')
  }),

    it('Notifications', () => {
    cy.visit('/locators/accessibility-tree')
    cy.findByRole('checkbox', { name: 'Email' }).should('be.checked')
    cy.findByRole('checkbox', { name: 'SMS' }).should('not.be.checked').check()
    cy.findByRole('region', { name: '3. Notifications' }).within(() => {
      cy.findByRole('status')
        .should('be.visible')
        .and('have.text', '5 notification types on')
    })
    cy.findByRole('checkbox', { name: 'Slack (managed by your admin)' }).should('be.checked').and('be.disabled')
    cy.findByRole('checkbox', { name: 'Webhook (managed by your admin)' }).should('not.be.checked').and('be.disabled')
    cy.get('summary').click()
    cy.findByRole('checkbox', { name: 'Weekly digest' }).should('be.visible').should('be.checked').uncheck()
    cy.findByRole('region', { name: '3. Notifications' }).within(() => {
      cy.findByRole('status')
        .should('be.visible')
        .and('have.text', '4 notification types on')
    })
    cy.findByRole('checkbox', { name: 'Product news' }).should('be.visible').should('not.be.checked').check()
    cy.findByRole('region', { name: '3. Notifications' }).within(() => {
      cy.findByRole('status')
        .should('be.visible')
        .and('have.text', '5 notification types on')
    })
  })
})

//<label><input type="checkbox">Product news</label>