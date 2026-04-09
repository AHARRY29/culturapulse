/**
 * Service de modération automatique pour Worldwide Cultural Heritage
 * Détecte contenu inapproprié, spam, et violations de politique
 */

interface ModerationResult {
  isApproved: boolean;
  confidence: number;
  flags: string[];
  reason?: string;
  suggestedAction: 'approve' | 'reject' | 'review' | 'flag';
}

interface ContentAnalysis {
  toxicity: number;
  spam: number;
  profanity: number;
  personalInfo: number;
  culturalSensitivity: number;
}

class ModerationService {
  private readonly toxicWords = [
    // Mots toxiques français
    'connard', 'salope', 'putain', 'merde', 'con', 'idiot', 'débile',
    // Mots toxiques anglais
    'fuck', 'shit', 'damn', 'stupid', 'idiot', 'hate', 'kill',
    // Termes discriminatoires
    'raciste', 'nazi', 'fasciste', 'terroriste'
  ];

  private readonly spamPatterns = [
    /(.)\1{4,}/g, // Répétition de caractères
    /[A-Z]{5,}/g, // Trop de majuscules
    /(\b\w+\b)(\s+\1){3,}/gi, // Répétition de mots
    /(https?:\/\/[^\s]+)/gi, // URLs suspectes
    /\b\d{10,}\b/g, // Longs numéros (téléphone, etc.)
  ];

  private readonly personalInfoPatterns = [
    /\b\d{3}[-.]?\d{2}[-.]?\d{4}\b/g, // SSN
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, // Email
    /\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g, // Carte de crédit
    /\b0[1-9][-\s]?\d{2}[-\s]?\d{2}[-\s]?\d{2}[-\s]?\d{2}\b/g, // Téléphone FR
  ];

  /**
   * Analyse le contenu et retourne un score de modération
   */
  async moderateContent(
    content: string, 
    userId: string, 
    type: 'post' | 'comment' | 'profile' = 'post'
  ): Promise<ModerationResult> {
    const analysis = this.analyzeContent(content);
    const userHistory = await this.getUserModerationHistory(userId);
    
    let confidence = 0;
    const flags: string[] = [];
    let suggestedAction: ModerationResult['suggestedAction'] = 'approve';

    // Analyse de toxicité
    if (analysis.toxicity > 0.7) {
      flags.push('high_toxicity');
      confidence += 0.3;
    } else if (analysis.toxicity > 0.4) {
      flags.push('moderate_toxicity');
      confidence += 0.15;
    }

    // Analyse de spam
    if (analysis.spam > 0.6) {
      flags.push('spam');
      confidence += 0.25;
    }

    // Analyse de grossièretés
    if (analysis.profanity > 0.5) {
      flags.push('profanity');
      confidence += 0.2;
    }

    // Informations personnelles
    if (analysis.personalInfo > 0.3) {
      flags.push('personal_info');
      confidence += 0.15;
    }

    // Sensibilité culturelle
    if (analysis.culturalSensitivity > 0.4) {
      flags.push('cultural_insensitive');
      confidence += 0.1;
    }

    // Prise en compte de l'historique utilisateur
    if (userHistory.violationCount > 3) {
      confidence += 0.1;
      flags.push('repeat_offender');
    }

    // Déterminer l'action suggérée
    if (confidence >= 0.8) {
      suggestedAction = 'reject';
    } else if (confidence >= 0.5) {
      suggestedAction = 'review';
    } else if (confidence >= 0.3) {
      suggestedAction = 'flag';
    }

    const isApproved = suggestedAction === 'approve';

    // Logger l'événement de modération
    await this.logModerationEvent({
      userId,
      content: content.substring(0, 100), // Tronquer pour privacy
      type,
      result: {
        isApproved,
        confidence,
        flags,
        suggestedAction
      },
      analysis
    });

    return {
      isApproved,
      confidence,
      flags,
      reason: flags.length > 0 ? this.generateReason(flags) : undefined,
      suggestedAction
    };
  }

  /**
   * Analyse détaillée du contenu
   */
  private analyzeContent(content: string): ContentAnalysis {
    const lowerContent = content.toLowerCase();
    
    // Analyse de toxicité
    const toxicityScore = this.calculateToxicity(lowerContent);
    
    // Analyse de spam
    const spamScore = this.calculateSpamScore(content);
    
    // Analyse de grossièretés
    const profanityScore = this.calculateProfanity(lowerContent);
    
    // Détection d'informations personnelles
    const personalInfoScore = this.detectPersonalInfo(content);
    
    // Sensibilité culturelle (basique)
    const culturalScore = this.analyzeCulturalSensitivity(lowerContent);

    return {
      toxicity: Math.min(toxicityScore, 1),
      spam: Math.min(spamScore, 1),
      profanity: Math.min(profanityScore, 1),
      personalInfo: Math.min(personalInfoScore, 1),
      culturalSensitivity: Math.min(culturalScore, 1)
    };
  }

  private calculateToxicity(content: string): number {
    let score = 0;
    const toxicMatches = this.toxicWords.filter(word => 
      content.includes(word)
    ).length;
    
    score = toxicMatches / Math.max(content.split(' ').length, 1);
    
    // Bonus pour caps lock excessif
    if (content.match(/[A-Z]{5,}/)) {
      score += 0.2;
    }
    
    // Bonus pour ponctuation excessive
    if (content.match(/[!]{3,}/) || content.match(/[?]{3,}/)) {
      score += 0.1;
    }
    
    return score;
  }

  private calculateSpamScore(content: string): number {
    let score = 0;
    
    this.spamPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) {
        score += matches.length * 0.2;
      }
    });
    
    // Très court ou très long
    if (content.length < 10 || content.length > 2000) {
      score += 0.3;
    }
    
    return score;
  }

  private calculateProfanity(content: string): number {
    const profaneWords = this.toxicWords.filter(word => 
      content.includes(word)
    );
    
    return profaneWords.length / Math.max(content.split(' ').length, 1);
  }

  private detectPersonalInfo(content: string): number {
    let score = 0;
    
    this.personalInfoPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) {
        score += matches.length * 0.5;
      }
    });
    
    return score;
  }

  private analyzeCulturalSensitivity(content: string): number {
    // Détection basique de contenu culturellement sensible
    const sensitiveTerms = [
      'race', 'religion', 'sexe', 'genre', 'orientation',
      'immigration', 'politique', 'nationalité'
    ];
    
    const negativeContext = [
      'déteste', 'hait', 'contre', 'anti', 'pas bien'
    ];
    
    let score = 0;
    
    sensitiveTerms.forEach(term => {
      if (content.includes(term)) {
        negativeContext.forEach(neg => {
          if (content.includes(neg)) {
            score += 0.2;
          }
        });
      }
    });
    
    return score;
  }

  private async getUserModerationHistory(userId: string) {
    // Simulation - À remplacer par vraie DB
    return {
      violationCount: 0,
      lastViolation: null,
      warnings: 0
    };
  }

  private generateReason(flags: string[]): string {
    const reasons = {
      high_toxicity: 'Contenu toxique détecté',
      moderate_toxicity: 'Contenu potentiellement toxique',
      spam: 'Contenu identifié comme spam',
      profanity: 'Langage inapproprié',
      personal_info: 'Informations personnelles détectées',
      cultural_insensitive: 'Contenu culturellement sensible',
      repeat_offender: 'Utilisateur avec historique de violations'
    };
    
    return flags.map(flag => reasons[flag as keyof typeof reasons]).join(', ');
  }

  private async logModerationEvent(event: any) {
    // Logger vers DB ou service externe
    console.log('[MODERATION]', {
      timestamp: new Date().toISOString(),
      ...event
    });
  }

  /**
   * Modère une image (placeholder pour futur service d'IA)
   */
  async moderateImage(imageUrl: string, userId: string): Promise<ModerationResult> {
    // Placeholder - À implémenter avec service d'IA d'images
    return {
      isApproved: true,
      confidence: 0.1,
      flags: [],
      suggestedAction: 'approve'
    };
  }

  /**
   * Modère un utilisateur basé sur son comportement
   */
  async moderateUser(userId: string): Promise<{
    status: 'active' | 'warned' | 'suspended' | 'banned';
    reason?: string;
  }> {
    const history = await this.getUserModerationHistory(userId);
    
    if (history.violationCount >= 10) {
      return { status: 'banned', reason: 'Violations répétées' };
    } else if (history.violationCount >= 5) {
      return { status: 'suspended', reason: 'Violations multiples' };
    } else if (history.violationCount >= 2) {
      return { status: 'warned', reason: 'Violations précédentes' };
    }
    
    return { status: 'active' };
  }
}

export const moderationService = new ModerationService();
export type { ModerationResult, ContentAnalysis };
