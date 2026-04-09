/// <reference types="cypress" />

/**
 * Commandes personnalisées Cypress pour Worldwide Cultural Heritage
 */

// Connexion utilisateur
Cypress.Commands.add('login', (email?: string, password?: string) => {
  const testEmail = email || Cypress.env('testUser').email;
  const testPassword = password || Cypress.env('testUser').password;

  cy.session([testEmail, testPassword], () => {
    cy.visit('/auth/login');
    cy.get('[data-cy="email-input"]').type(testEmail);
    cy.get('[data-cy="password-input"]').type(testPassword);
    cy.get('[data-cy="login-button"]').click();
    cy.url().should('not.include', '/auth/signin');
    cy.get('[data-cy="user-menu"]').should('be.visible');
  });
});

// Déconnexion utilisateur
Cypress.Commands.add('logout', () => {
  cy.get('[data-cy="user-menu"]').click();
  cy.get('[data-cy="logout-button"]').click();
  cy.url().should('include', '/');
});

// Créer un post
Cypress.Commands.add('createPost', (content: string) => {
  cy.visit('/social');
  cy.get('[data-cy="create-post-textarea"]').type(content);
  cy.get('[data-cy="publish-post-button"]').click();
  cy.get('[data-cy="post-content"]').should('contain', content);
});

// Attendre une réponse API
Cypress.Commands.add('waitForApiResponse', (alias: string) => {
  cy.wait(alias).then((interception) => {
    expect(interception.response?.statusCode).to.be.oneOf([200, 201, 204]);
  });
});

// Vérification d'accessibilité basique
Cypress.Commands.add('checkAccessibility', () => {
  // Vérifier les images sans alt
  cy.get('img').each(($img) => {
    cy.wrap($img).should('have.attr', 'alt');
  });

  // Vérifier les liens sans texte
  cy.get('a').each(($link) => {
    const text = $link.text().trim();
    const ariaLabel = $link.attr('aria-label');
    expect(text || ariaLabel).to.not.be.empty;
  });

  // Vérifier les boutons
  cy.get('button').each(($button) => {
    const text = $button.text().trim();
    const ariaLabel = $button.attr('aria-label');
    expect(text || ariaLabel).to.not.be.empty;
  });
});
