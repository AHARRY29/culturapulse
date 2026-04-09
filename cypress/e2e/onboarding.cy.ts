/**
 * Tests E2E pour l'onboarding Worldwide Cultural Heritage
 */

describe('Onboarding', () => {
  beforeEach(() => {
    // Setup interceptors pour les API d'onboarding
  });

  it('devrait afficher le processus d\'onboarding pour nouveaux utilisateurs', () => {
    // Simuler un utilisateur sans onboarding complété
    cy.visit('/dashboard');
    
    cy.get('[data-cy="onboarding-welcome"]').should('be.visible');
    cy.get('[data-cy="onboarding-start"]').click();
    
    // Étape profil
    cy.get('[data-cy="onboarding-name"]').type('Test User');
    cy.get('[data-cy="onboarding-bio"]').type('Passionné de culture urbaine');
    cy.get('[data-cy="onboarding-next"]').click();
    
    // Étape intérêts
    cy.get('[data-cy="interest-music"]').click();
    cy.get('[data-cy="interest-fashion"]').click();
    cy.get('[data-cy="onboarding-next"]').click();
    
    // Étape complétion
    cy.get('[data-cy="onboarding-complete"]').click();
    cy.get('[data-cy="dashboard-header"]').should('be.visible');
  });

  it('devrait permettre de skip l\'onboarding', () => {
    cy.visit('/dashboard');
    
    cy.get('[data-cy="onboarding-skip"]').click();
    cy.get('[data-cy="dashboard-header"]').should('be.visible');
  });
});
