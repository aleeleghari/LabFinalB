// Custom Cypress commands (Task 2 — Custom Command exercise)

/**
 * Logs in to SauceDemo by filling the username + password and clicking login.
 * Usage: cy.login('standard_user', 'secret_sauce')
 */
Cypress.Commands.add("login", (username, password) => {
  cy.get("#user-name").clear().type(username);
  cy.get("#password").clear().type(password);
  cy.get("#login-button").click();
});
