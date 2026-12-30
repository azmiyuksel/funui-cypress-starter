it('signs in to the practice login form', () => {
  cy.visit('/challenges/login', {
    onBeforeLoad(win) {
      // Remember the consent choice before visiting the page so the banner cannot cover the form.
      win.localStorage.setItem('funui-consent', 'denied');
    }
  });
  cy.get('[data-testid="login-username"]').type('gunther');
  cy.get('[data-testid="login-password"]').type('CentralPerk123!');
  cy.get('[data-testid="login-submit"]').click();
  cy.url().should('include', '/challenges/login/secure');
  cy.get('[data-testid="login-logout"]').should('be.visible');
  cy.get('[data-testid="flash"]').should('have.class', 'flash-success');
});
