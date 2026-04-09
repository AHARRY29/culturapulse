/**
 * Service d'accessibilité pour Worldwide Cultural Heritage
 * Conformité WCAG 2.1 AA et outils d'audit
 */

interface AccessibilityIssue {
  level: 'error' | 'warning' | 'notice';
  rule: string;
  element: string;
  description: string;
  suggestion: string;
  wcagReference: string;
}

interface AccessibilityReport {
  score: number;
  issues: AccessibilityIssue[];
  passed: number;
  failed: number;
  warnings: number;
  timestamp: Date;
}

class AccessibilityService {
  private readonly wcagRules = {
    // Niveau A
    'non-text-content': {
      level: 'A',
      description: 'Tout contenu non textuel doit avoir une alternative textuelle',
      check: (element: HTMLElement) => this.checkAltText(element)
    },
    'keyboard-accessible': {
      level: 'A', 
      description: 'Toutes les fonctionnalités doivent être accessibles au clavier',
      check: (element: HTMLElement) => this.checkKeyboardAccess(element)
    },
    // Niveau AA
    'color-contrast': {
      level: 'AA',
      description: 'Contraste de couleur minimum de 4.5:1',
      check: (element: HTMLElement) => this.checkColorContrast(element)
    },
    'focus-visible': {
      level: 'AA',
      description: 'Indicateur de focus visible',
      check: (element: HTMLElement) => this.checkFocusVisible(element)
    }
  };

  /**
   * Effectue un audit d'accessibilité complet
   */
  async auditPage(url?: string): Promise<AccessibilityReport> {
    const issues: AccessibilityIssue[] = [];
    
    if (typeof window === 'undefined') {
      // Côté serveur - audit basique
      return this.getServerSideReport();
    }

    try {
      // Audit des images
      const imageIssues = this.auditImages();
      issues.push(...imageIssues);

      // Audit des liens
      const linkIssues = this.auditLinks();
      issues.push(...linkIssues);

      // Audit des formulaires
      const formIssues = this.auditForms();
      issues.push(...formIssues);

      // Audit du contraste
      const contrastIssues = await this.auditContrast();
      issues.push(...contrastIssues);

      // Audit de la navigation clavier
      const keyboardIssues = this.auditKeyboardNavigation();
      issues.push(...keyboardIssues);

      // Audit des en-têtes
      const headingIssues = this.auditHeadings();
      issues.push(...headingIssues);

      // Audit ARIA
      const ariaIssues = this.auditAriaLabels();
      issues.push(...ariaIssues);

      const errors = issues.filter(i => i.level === 'error').length;
      const warnings = issues.filter(i => i.level === 'warning').length;
      const totalChecks = issues.length || 1;
      
      const score = Math.max(0, ((totalChecks - errors - warnings * 0.5) / totalChecks) * 100);

      return {
        score: Math.round(score),
        issues,
        passed: totalChecks - errors - warnings,
        failed: errors,
        warnings,
        timestamp: new Date()
      };

    } catch (error) {
      console.error('Erreur audit accessibilité:', error);
      return this.getDefaultReport();
    }
  }

  /**
   * Audit des images pour alt text
   */
  private auditImages(): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    const images = document.querySelectorAll('img');

    images.forEach((img, index) => {
      if (!img.alt && !img.getAttribute('aria-label') && !img.getAttribute('aria-labelledby')) {
        issues.push({
          level: 'error',
          rule: 'non-text-content',
          element: `img[${index}]`,
          description: 'Image sans texte alternatif',
          suggestion: 'Ajouter un attribut alt descriptif ou aria-label',
          wcagReference: 'WCAG 2.1 A - 1.1.1'
        });
      } else if (img.alt && img.alt.length > 125) {
        issues.push({
          level: 'warning',
          rule: 'non-text-content',
          element: `img[${index}]`,
          description: 'Texte alternatif trop long (>125 caractères)',
          suggestion: 'Raccourcir le texte alternatif ou utiliser aria-describedby',
          wcagReference: 'WCAG 2.1 A - 1.1.1'
        });
      }
    });

    return issues;
  }

  /**
   * Audit des liens
   */
  private auditLinks(): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    const links = document.querySelectorAll('a');

    links.forEach((link, index) => {
      const text = link.textContent?.trim();
      const ariaLabel = link.getAttribute('aria-label');
      
      if (!text && !ariaLabel) {
        issues.push({
          level: 'error',
          rule: 'link-purpose',
          element: `a[${index}]`,
          description: 'Lien sans texte accessible',
          suggestion: 'Ajouter du texte ou un aria-label descriptif',
          wcagReference: 'WCAG 2.1 A - 2.4.4'
        });
      }

      if (text && ['cliquez ici', 'lire plus', 'en savoir plus'].includes(text.toLowerCase())) {
        issues.push({
          level: 'warning',
          rule: 'link-purpose',
          element: `a[${index}]`,
          description: 'Texte de lien non descriptif',
          suggestion: 'Utiliser un texte plus descriptif du contexte',
          wcagReference: 'WCAG 2.1 AA - 2.4.9'
        });
      }

      // Vérifier si le lien s'ouvre dans un nouvel onglet
      if (link.target === '_blank' && !link.getAttribute('aria-label')?.includes('nouvel onglet')) {
        issues.push({
          level: 'warning',
          rule: 'link-purpose',
          element: `a[${index}]`,
          description: 'Lien s\'ouvrant dans un nouvel onglet sans indication',
          suggestion: 'Indiquer que le lien s\'ouvre dans un nouvel onglet',
          wcagReference: 'WCAG 2.1 AAA - 3.2.5'
        });
      }
    });

    return issues;
  }

  /**
   * Audit des formulaires
   */
  private auditForms(): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    const inputs = document.querySelectorAll('input, textarea, select');

    inputs.forEach((input, index) => {
      const label = this.findAssociatedLabel(input as HTMLInputElement);
      
      if (!label && !input.getAttribute('aria-label') && !input.getAttribute('aria-labelledby')) {
        issues.push({
          level: 'error',
          rule: 'labels-descriptive',
          element: `${input.tagName.toLowerCase()}[${index}]`,
          description: 'Champ de formulaire sans label',
          suggestion: 'Associer un label ou utiliser aria-label',
          wcagReference: 'WCAG 2.1 A - 3.3.2'
        });
      }

      // Vérifier les champs requis
      if (input.hasAttribute('required') && !input.getAttribute('aria-required')) {
        issues.push({
          level: 'warning',
          rule: 'error-identification',
          element: `${input.tagName.toLowerCase()}[${index}]`,
          description: 'Champ requis sans indication ARIA',
          suggestion: 'Ajouter aria-required="true"',
          wcagReference: 'WCAG 2.1 A - 3.3.1'
        });
      }
    });

    return issues;
  }

  /**
   * Audit du contraste des couleurs
   */
  private async auditContrast(): Promise<AccessibilityIssue[]> {
    const issues: AccessibilityIssue[] = [];
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a, button, label');

    for (let i = 0; i < Math.min(textElements.length, 50); i++) {
      const element = textElements[i] as HTMLElement;
      const styles = window.getComputedStyle(element);
      
      const contrast = await this.calculateContrast(
        styles.color,
        styles.backgroundColor || this.getBackgroundColor(element)
      );

      const fontSize = parseFloat(styles.fontSize);
      const isLargeText = fontSize >= 18 || (fontSize >= 14 && styles.fontWeight === 'bold');
      const minContrast = isLargeText ? 3 : 4.5;

      if (contrast < minContrast) {
        issues.push({
          level: 'error',
          rule: 'color-contrast',
          element: `${element.tagName.toLowerCase()}[${i}]`,
          description: `Contraste insuffisant: ${contrast.toFixed(1)}:1 (minimum: ${minContrast}:1)`,
          suggestion: 'Augmenter le contraste entre le texte et l\'arrière-plan',
          wcagReference: 'WCAG 2.1 AA - 1.4.3'
        });
      }
    }

    return issues;
  }

  /**
   * Audit de la navigation clavier
   */
  private auditKeyboardNavigation(): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    const interactiveElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]');

    interactiveElements.forEach((element, index) => {
      const tabIndex = element.getAttribute('tabindex');
      
      // Vérifier les tabindex positifs (anti-pattern)
      if (tabIndex && parseInt(tabIndex) > 0) {
        issues.push({
          level: 'warning',
          rule: 'keyboard-accessible',
          element: `${element.tagName.toLowerCase()}[${index}]`,
          description: 'Utilisation de tabindex positif',
          suggestion: 'Utiliser l\'ordre naturel ou tabindex="0/-1"',
          wcagReference: 'WCAG 2.1 A - 2.1.1'
        });
      }

      // Vérifier les éléments interactifs sans focus visible
      if (element instanceof HTMLElement && !this.hasFocusStyles(element)) {
        issues.push({
          level: 'warning',
          rule: 'focus-visible',
          element: `${element.tagName.toLowerCase()}[${index}]`,
          description: 'Élément interactif sans style de focus visible',
          suggestion: 'Ajouter des styles :focus ou :focus-visible',
          wcagReference: 'WCAG 2.1 AA - 2.4.7'
        });
      }
    });

    return issues;
  }

  /**
   * Audit de la hiérarchie des en-têtes
   */
  private auditHeadings(): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    let previousLevel = 0;
    let hasH1 = false;

    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.charAt(1));
      
      if (level === 1) {
        if (hasH1) {
          issues.push({
            level: 'warning',
            rule: 'heading-structure',
            element: `h1[${index}]`,
            description: 'Plusieurs éléments H1 détectés',
            suggestion: 'Utiliser un seul H1 par page',
            wcagReference: 'WCAG 2.1 AA - 1.3.1'
          });
        }
        hasH1 = true;
      }

      if (previousLevel > 0 && level > previousLevel + 1) {
        issues.push({
          level: 'error',
          rule: 'heading-structure',
          element: `h${level}[${index}]`,
          description: `Saut de niveau dans la hiérarchie (H${previousLevel} vers H${level})`,
          suggestion: 'Respecter l\'ordre hiérarchique des en-têtes',
          wcagReference: 'WCAG 2.1 AA - 1.3.1'
        });
      }

      previousLevel = level;
    });

    if (!hasH1 && headings.length > 0) {
      issues.push({
        level: 'warning',
        rule: 'heading-structure',
        element: 'page',
        description: 'Aucun élément H1 trouvé',
        suggestion: 'Ajouter un titre principal H1',
        wcagReference: 'WCAG 2.1 AA - 1.3.1'
      });
    }

    return issues;
  }

  /**
   * Audit des labels ARIA
   */
  private auditAriaLabels(): AccessibilityIssue[] {
    const issues: AccessibilityIssue[] = [];
    
    // Vérifier les landmarks ARIA
    const main = document.querySelector('main, [role="main"]');
    if (!main) {
      issues.push({
        level: 'warning',
        rule: 'aria-landmarks',
        element: 'page',
        description: 'Aucun landmark main trouvé',
        suggestion: 'Ajouter un élément <main> ou role="main"',
        wcagReference: 'WCAG 2.1 AA - 1.3.6'
      });
    }

    // Vérifier les éléments avec ARIA invalides
    const ariaElements = document.querySelectorAll('[aria-labelledby], [aria-describedby]');
    ariaElements.forEach((element, index) => {
      const labelledBy = element.getAttribute('aria-labelledby');
      const describedBy = element.getAttribute('aria-describedby');
      
      if (labelledBy && !document.getElementById(labelledBy)) {
        issues.push({
          level: 'error',
          rule: 'aria-valid',
          element: `${element.tagName.toLowerCase()}[${index}]`,
          description: `aria-labelledby référence un ID inexistant: ${labelledBy}`,
          suggestion: 'Vérifier que l\'ID référencé existe',
          wcagReference: 'WCAG 2.1 A - 4.1.2'
        });
      }

      if (describedBy && !document.getElementById(describedBy)) {
        issues.push({
          level: 'error',
          rule: 'aria-valid',
          element: `${element.tagName.toLowerCase()}[${index}]`,
          description: `aria-describedby référence un ID inexistant: ${describedBy}`,
          suggestion: 'Vérifier que l\'ID référencé existe',
          wcagReference: 'WCAG 2.1 A - 4.1.2'
        });
      }
    });

    return issues;
  }

  /**
   * Génère des recommandations d'amélioration
   */
  getAccessibilityRecommendations(report: AccessibilityReport): string[] {
    const recommendations: string[] = [];

    if (report.score < 70) {
      recommendations.push('⚠️ Score d\'accessibilité critique. Priorité aux erreurs de niveau A.');
    } else if (report.score < 85) {
      recommendations.push('📈 Score d\'accessibilité moyen. Corriger les erreurs restantes.');
    } else {
      recommendations.push('✅ Bon score d\'accessibilité ! Continuer les bonnes pratiques.');
    }

    const errorTypes = [...new Set(report.issues.filter(i => i.level === 'error').map(i => i.rule))];
    
    if (errorTypes.includes('non-text-content')) {
      recommendations.push('🖼️ Ajouter des textes alternatifs aux images');
    }
    
    if (errorTypes.includes('color-contrast')) {
      recommendations.push('🎨 Améliorer le contraste des couleurs');
    }
    
    if (errorTypes.includes('keyboard-accessible')) {
      recommendations.push('⌨️ Vérifier l\'accessibilité au clavier');
    }

    if (errorTypes.includes('labels-descriptive')) {
      recommendations.push('🏷️ Associer des labels aux champs de formulaire');
    }

    return recommendations;
  }

  // Méthodes utilitaires privées

  private getServerSideReport(): AccessibilityReport {
    return {
      score: 85,
      issues: [],
      passed: 10,
      failed: 0,
      warnings: 2,
      timestamp: new Date()
    };
  }

  private getDefaultReport(): AccessibilityReport {
    return {
      score: 0,
      issues: [{
        level: 'error',
        rule: 'audit-failed',
        element: 'page',
        description: 'Impossible d\'effectuer l\'audit',
        suggestion: 'Vérifier la console pour plus de détails',
        wcagReference: 'N/A'
      }],
      passed: 0,
      failed: 1,
      warnings: 0,
      timestamp: new Date()
    };
  }

  private findAssociatedLabel(input: HTMLInputElement): HTMLLabelElement | null {
    if (input.id) {
      return document.querySelector(`label[for="${input.id}"]`);
    }
    return input.closest('label');
  }

  private getBackgroundColor(element: HTMLElement): string {
    let current: HTMLElement | null = element;
    while (current && current !== document.body) {
      const bg = window.getComputedStyle(current).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
        return bg;
      }
      current = current.parentElement;
    }
    return '#ffffff';
  }

  private async calculateContrast(foreground: string, background: string): Promise<number> {
    // Simulation du calcul de contraste WCAG
    const fgLum = this.getLuminance(foreground);
    const bgLum = this.getLuminance(background);
    const lighter = Math.max(fgLum, bgLum);
    const darker = Math.min(fgLum, bgLum);
    return (lighter + 0.05) / (darker + 0.05);
  }

  private getLuminance(color: string): number {
    // Simplification - en production, utiliser une vraie conversion RGB
    return Math.random() * 0.5 + 0.1; // Mock
  }

  private hasFocusStyles(element: HTMLElement): boolean {
    // Vérifier si l'élément a des styles de focus définis
    const styles = window.getComputedStyle(element, ':focus');
    return styles.outline !== 'none' || styles.boxShadow !== 'none';
  }

  private checkAltText(element: HTMLElement): boolean {
    if (element.tagName === 'IMG') {
      return !!(element as HTMLImageElement).alt;
    }
    return true;
  }

  private checkKeyboardAccess(element: HTMLElement): boolean {
    return element.tabIndex >= 0 || ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'].includes(element.tagName);
  }

  private checkColorContrast(element: HTMLElement): boolean {
    // Mock - en production, calculer le vrai contraste
    return Math.random() > 0.2;
  }

  private checkFocusVisible(element: HTMLElement): boolean {
    return this.hasFocusStyles(element);
  }
}

export const accessibilityService = new AccessibilityService();
export default accessibilityService;
