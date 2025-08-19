/**
 * Tests E2E pour l'authentification CulturaPulse
 */

describe('Authentification', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/social/posts*').as('getPosts');
    cy.intercept('POST', '/api/social/posts').as('createPost');
  });

  it('devrait afficher la page de connexion', () => {
    cy.visit('/auth/signin');
    cy.get('[data-cy="email-input"]').should('be.visible');
    cy.get('[data-cy="password-input"]').should('be.visible');
    cy.get('[data-cy="login-button"]').should('be.visible');
    cy.checkAccessibility();
  });

  it('devrait se connecter avec des identifiants valides', () => {
    cy.visit('/auth/signin');
    
    cy.get('[data-cy="email-input"]').type('demo1@culturapulse.com');
    cy.get('[data-cy="password-input"]').type('demo123');
    cy.get('[data-cy="login-button"]').click();
    
    cy.url().should('not.include', '/auth/signin');
    cy.get('[data-cy="user-menu"]').should('be.visible');
  });

  it('devrait afficher une erreur avec des identifiants invalides', () => {
    cy.visit('/auth/signin');
    
    cy.get('[data-cy="email-input"]').type('invalid@example.com');
    cy.get('[data-cy="password-input"]').type('wrongpassword');
    cy.get('[data-cy="login-button"]').click();
    
    cy.get('[data-cy="error-message"]').should('be.visible');
    cy.url().should('include', '/auth/signin');
  });

  it('devrait se déconnecter correctement', () => {
    cy.login();
    cy.visit('/dashboard');
    
    cy.get('[data-cy="user-menu"]').click();
    cy.get('[data-cy="logout-button"]').click();
    
    cy.url().should('include', '/');
    cy.get('[data-cy="user-menu"]').should('not.exist');
  });

  it('devrait rediriger vers la page de connexion si non authentifié', () => {
    cy.visit('/dashboard');
    cy.url().should('include', '/auth/signin');
  });
});
