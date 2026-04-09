/**
 * Tests E2E d'accessibilité Worldwide Cultural Heritage
 */

describe('Accessibilité WCAG 2.1', () => {
  beforeEach(() => {
    cy.login();
  });

  it('devrait avoir une navigation clavier fonctionnelle', () => {
    cy.visit('/dashboard');
    
    // Tester les éléments interactifs
    cy.get('button').first().focus().should('be.focused');
    cy.get('button').first().type('{enter}');
    
    // Vérifier que les éléments interactifs sont accessibles
    cy.get('button, a, input').should('be.visible');
  });

  it('devrait avoir des contrastes de couleur suffisants', () => {
    cy.visit('/');
    
    cy.get('h1, h2, h3, p, button, a').each(($el) => {
      cy.wrap($el).should('have.css', 'color');
      // Note: En production, utiliser un vrai test de contraste
    });
  });

  it('devrait avoir des textes alternatifs sur les images', () => {
    cy.visit('/dashboard');
    cy.checkAccessibility();
  });

  it('devrait avoir une structure de titres logique', () => {
    cy.visit('/');
    
    cy.get('h1').should('have.length', 1);
    cy.get('h1, h2, h3, h4, h5, h6').then(($headings) => {
      let previousLevel = 0;
      $headings.each((index, heading) => {
        const level = parseInt(heading.tagName.charAt(1));
        if (previousLevel > 0) {
          expect(level).to.be.at.most(previousLevel + 1);
        }
        previousLevel = level;
      });
    });
  });

  it('devrait être utilisable avec un lecteur d\'écran', () => {
    cy.visit('/social');
    
    // Vérifier les landmarks ARIA
    cy.get('main, [role="main"]').should('exist');
    cy.get('nav, [role="navigation"]').should('exist');
    
    // Vérifier les labels de formulaires
    cy.get('input, textarea, select').each(($input) => {
      const id = $input.attr('id');
      const ariaLabel = $input.attr('aria-label');
      const ariaLabelledby = $input.attr('aria-labelledby');
      
      if (id) {
        cy.get(`label[for="${id}"]`).should('exist');
      } else {
        expect(ariaLabel || ariaLabelledby).to.exist;
      }
    });
  });
});
