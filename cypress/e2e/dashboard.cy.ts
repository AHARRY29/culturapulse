/**
 * Tests E2E pour le dashboard Worldwide Cultural Heritage
 */

describe('Dashboard', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/recommendations*').as('getRecommendations');
    cy.login();
  });

  it('devrait afficher le dashboard avec recommandations', () => {
    cy.visit('/dashboard');
    cy.waitForApiResponse('@getRecommendations');
    
    cy.get('[data-cy="dashboard-header"]').should('be.visible');
    cy.get('[data-cy="playlist-recommendations"]').should('be.visible');
    cy.get('[data-cy="look-recommendations"]').should('be.visible');
    cy.checkAccessibility();
  });

  it('devrait rafraîchir les recommandations', () => {
    cy.visit('/dashboard');
    cy.waitForApiResponse('@getRecommendations');
    
    cy.get('[data-cy="refresh-button"]').click();
    cy.waitForApiResponse('@getRecommendations');
    cy.get('[data-cy="loading"]').should('not.exist');
  });

  it('devrait naviguer vers le feed social', () => {
    cy.visit('/dashboard');
    
    cy.get('[data-cy="social-feed-section"]').should('be.visible');
    cy.get('[data-cy="view-all-posts"]').click();
    cy.url().should('include', '/social');
  });

  it('devrait être performant', () => {
    cy.visit('/dashboard');
    cy.window().its('document.readyState').should('equal', 'complete');
    cy.window().then((win) => {
      const loadTime = win.performance.timing.loadEventEnd - win.performance.timing.navigationStart;
      expect(loadTime).to.be.lessThan(5000);
    });
  });
});
