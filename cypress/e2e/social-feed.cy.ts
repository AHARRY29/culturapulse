/**
 * Tests E2E pour le feed social Worldwide Cultural Heritage
 */

describe('Feed Social', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/social/posts*').as('getPosts');
    cy.intercept('POST', '/api/social/posts').as('createPost');
    cy.intercept('POST', '/api/social/posts/*/like').as('likePost');
    cy.login();
  });

  it('devrait afficher le feed social', () => {
    cy.visit('/social');
    cy.waitForApiResponse('@getPosts');
    
    cy.get('[data-cy="social-feed"]').should('be.visible');
    cy.get('[data-cy="create-post-form"]').should('be.visible');
    cy.checkAccessibility();
  });

  it('devrait créer un nouveau post', () => {
    const postContent = 'Test post depuis Cypress ' + Date.now();
    
    cy.visit('/social');
    cy.get('[data-cy="create-post-textarea"]').type(postContent);
    cy.get('[data-cy="publish-post-button"]').click();
    
    cy.waitForApiResponse('@createPost');
    cy.get('[data-cy="post-content"]').first().should('contain', postContent);
  });

  it('devrait liker un post', () => {
    cy.visit('/social');
    cy.waitForApiResponse('@getPosts');
    
    cy.get('[data-cy="like-button"]').first().click();
    cy.waitForApiResponse('@likePost');
    
    cy.get('[data-cy="like-button"]').first().should('have.class', 'liked');
  });

  it('devrait charger plus de posts en scrollant', () => {
    cy.visit('/social');
    cy.waitForApiResponse('@getPosts');
    
    cy.get('[data-cy="post-card"]').should('have.length.greaterThan', 0);
    
    cy.scrollTo('bottom');
    cy.get('[data-cy="loading-more"]').should('be.visible');
    
    cy.wait(2000);
    cy.get('[data-cy="post-card"]').should('have.length.greaterThan', 5);
  });

  it('devrait filtrer les posts par type', () => {
    cy.visit('/social');
    cy.waitForApiResponse('@getPosts');
    
    cy.get('[data-cy="filter-playlist"]').click();
    cy.get('[data-cy="post-card"]').each(($post) => {
      cy.wrap($post).should('have.attr', 'data-type', 'playlist');
    });
  });

  it('devrait être responsive', () => {
    cy.visit('/social');
    
    // Test mobile
    cy.viewport(320, 568);
    cy.get('[data-cy="social-feed"]').should('be.visible');
    
    // Test tablet
    cy.viewport(768, 1024);
    cy.get('[data-cy="social-feed"]').should('be.visible');
    
    // Test desktop
    cy.viewport(1280, 720);
    cy.get('[data-cy="social-feed"]').should('be.visible');
  });
});
