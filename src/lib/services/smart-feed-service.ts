/**
 * Service d'algorithme de feed intelligent pour Worldwide Cultural Heritage
 * Personnalise le contenu basé sur les goûts et comportements utilisateur
 */

interface UserProfile {
  id: string;
  interests: string[];
  musicGenres: string[];
  fashionStyles: string[];
  interactions: {
    likes: string[];
    comments: string[];
    shares: string[];
    views: string[];
  };
  preferences: {
    aiRecommendations: boolean;
    privacy: 'public' | 'private' | 'friends';
  };
}

interface ContentItem {
  id: string;
  type: 'post' | 'playlist' | 'look' | 'event';
  authorId: string;
  content: string;
  tags: string[];
  category: string;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
  createdAt: Date;
  trending?: boolean;
  quality?: number; // Score de qualité du contenu
}

interface FeedItem extends ContentItem {
  score: number;
  reason: string[];
  relevanceFactors: {
    interest: number;
    engagement: number;
    recency: number;
    quality: number;
    social: number;
    diversity: number;
  };
}

class SmartFeedService {
  /**
   * Génère un feed personnalisé pour un utilisateur
   */
  async generatePersonalizedFeed(
    userId: string,
    limit: number = 20,
    offset: number = 0
  ): Promise<FeedItem[]> {
    try {
      // 1. Récupérer le profil utilisateur
      const userProfile = await this.getUserProfile(userId);
      if (!userProfile) {
        return await this.getDefaultFeed(limit, offset);
      }

      // 2. Récupérer le contenu disponible
      const allContent = await this.getAvailableContent(userId);

      // 3. Calculer les scores pour chaque élément
      const scoredContent = allContent.map(item => 
        this.calculateContentScore(item, userProfile)
      );

      // 4. Appliquer les filtres de diversité et qualité
      const diversifiedFeed = this.applyDiversityFilters(scoredContent, userProfile);

      // 5. Trier par score et appliquer pagination
      const finalFeed = diversifiedFeed
        .sort((a, b) => b.score - a.score)
        .slice(offset, offset + limit);

      // 6. Logger pour analytics
      this.logFeedGeneration(userId, finalFeed);

      return finalFeed;

    } catch (error) {
      console.error('Erreur génération feed intelligent:', error);
      return await this.getDefaultFeed(limit, offset);
    }
  }

  /**
   * Calcule le score de relevance d'un contenu pour un utilisateur
   */
  private calculateContentScore(content: ContentItem, user: UserProfile): FeedItem {
    const factors = {
      interest: this.calculateInterestScore(content, user),
      engagement: this.calculateEngagementScore(content),
      recency: this.calculateRecencyScore(content),
      quality: this.calculateQualityScore(content),
      social: this.calculateSocialScore(content, user),
      diversity: 1.0 // Ajusté plus tard par les filtres de diversité
    };

    // Poids des différents facteurs
    const weights = {
      interest: 0.35,
      engagement: 0.20,
      recency: 0.15,
      quality: 0.15,
      social: 0.10,
      diversity: 0.05
    };

    // Calcul du score final
    const score = Object.entries(factors).reduce((total, [key, value]) => {
      return total + (value * weights[key as keyof typeof weights]);
    }, 0);

    // Génération des raisons de recommandation
    const reasons = this.generateRecommendationReasons(factors, user);

    return {
      ...content,
      score,
      reason: reasons,
      relevanceFactors: factors
    };
  }

  /**
   * Score basé sur les intérêts de l'utilisateur
   */
  private calculateInterestScore(content: ContentItem, user: UserProfile): number {
    let score = 0;

    // Correspondance avec les intérêts généraux
    const interestMatches = content.tags.filter(tag => 
      user.interests.some(interest => 
        interest.toLowerCase().includes(tag.toLowerCase()) ||
        tag.toLowerCase().includes(interest.toLowerCase())
      )
    ).length;

    score += interestMatches * 0.3;

    // Correspondance avec les genres musicaux (si playlist/musique)
    if (content.type === 'playlist' || content.category === 'music') {
      const musicMatches = content.tags.filter(tag =>
        user.musicGenres.some(genre =>
          genre.toLowerCase().includes(tag.toLowerCase()) ||
          tag.toLowerCase().includes(genre.toLowerCase())
        )
      ).length;
      score += musicMatches * 0.4;
    }

    // Correspondance avec les styles mode (si look/fashion)
    if (content.type === 'look' || content.category === 'fashion') {
      const fashionMatches = content.tags.filter(tag =>
        user.fashionStyles.some(style =>
          style.toLowerCase().includes(tag.toLowerCase()) ||
          tag.toLowerCase().includes(style.toLowerCase())
        )
      ).length;
      score += fashionMatches * 0.4;
    }

    return Math.min(score, 1.0);
  }

  /**
   * Score basé sur l'engagement du contenu
   */
  private calculateEngagementScore(content: ContentItem): number {
    const { likes, comments, shares, views } = content.engagement;
    
    // Normalisation basée sur des seuils typiques
    const normalizedLikes = Math.min(likes / 100, 1.0);
    const normalizedComments = Math.min(comments / 20, 1.0);
    const normalizedShares = Math.min(shares / 10, 1.0);
    const normalizedViews = Math.min(views / 1000, 1.0);

    // Calcul pondéré
    return (
      normalizedLikes * 0.3 +
      normalizedComments * 0.3 +
      normalizedShares * 0.25 +
      normalizedViews * 0.15
    );
  }

  /**
   * Score basé sur la récence du contenu
   */
  private calculateRecencyScore(content: ContentItem): number {
    const now = new Date();
    const contentAge = now.getTime() - content.createdAt.getTime();
    const hoursOld = contentAge / (1000 * 60 * 60);

    // Décroissance exponentielle sur 48h
    if (hoursOld <= 1) return 1.0;
    if (hoursOld <= 6) return 0.9;
    if (hoursOld <= 24) return 0.7;
    if (hoursOld <= 48) return 0.5;
    if (hoursOld <= 168) return 0.3; // 1 semaine
    return 0.1;
  }

  /**
   * Score de qualité du contenu
   */
  private calculateQualityScore(content: ContentItem): number {
    let score = content.quality || 0.5;

    // Bonus pour contenu trending
    if (content.trending) {
      score += 0.2;
    }

    // Bonus pour ratio engagement/vues élevé
    const engagementRate = content.engagement.views > 0 
      ? (content.engagement.likes + content.engagement.comments) / content.engagement.views
      : 0;
    
    if (engagementRate > 0.1) score += 0.15;
    if (engagementRate > 0.05) score += 0.1;

    return Math.min(score, 1.0);
  }

  /**
   * Score social basé sur les connexions utilisateur
   */
  private calculateSocialScore(content: ContentItem, user: UserProfile): number {
    // Si l'utilisateur a déjà interagi avec cet auteur
    if (user.interactions.likes.includes(content.authorId) ||
        user.interactions.comments.includes(content.authorId)) {
      return 0.8;
    }

    // TODO: Intégrer données d'amitié/follows
    return 0.2;
  }

  /**
   * Applique des filtres de diversité au feed
   */
  private applyDiversityFilters(content: FeedItem[], user: UserProfile): FeedItem[] {
    const diversified: FeedItem[] = [];
    const authorCounts: { [key: string]: number } = {};
    const categoryCounts: { [key: string]: number } = {};
    const typeCounts: { [key: string]: number } = {};

    for (const item of content) {
      // Limiter le nombre de posts par auteur
      const authorCount = authorCounts[item.authorId] || 0;
      if (authorCount >= 3) {
        item.relevanceFactors.diversity *= 0.3;
      }

      // Diversifier les catégories
      const categoryCount = categoryCounts[item.category] || 0;
      if (categoryCount >= 5) {
        item.relevanceFactors.diversity *= 0.5;
      }

      // Diversifier les types de contenu
      const typeCount = typeCounts[item.type] || 0;
      if (typeCount >= 4) {
        item.relevanceFactors.diversity *= 0.7;
      }

      // Recalculer le score avec la diversité
      item.score = Object.entries(item.relevanceFactors).reduce((total, [key, value]) => {
        const weights = { interest: 0.35, engagement: 0.20, recency: 0.15, quality: 0.15, social: 0.10, diversity: 0.05 };
        return total + (value * (weights[key as keyof typeof weights] || 0));
      }, 0);

      diversified.push(item);

      // Mettre à jour les compteurs
      authorCounts[item.authorId] = authorCount + 1;
      categoryCounts[item.category] = categoryCount + 1;
      typeCounts[item.type] = typeCount + 1;
    }

    return diversified;
  }

  /**
   * Génère les raisons de recommandation
   */
  private generateRecommendationReasons(factors: any, user: UserProfile): string[] {
    const reasons: string[] = [];

    if (factors.interest > 0.6) {
      reasons.push('Correspond à vos centres d\'intérêt');
    }
    
    if (factors.engagement > 0.7) {
      reasons.push('Très populaire dans la communauté');
    }
    
    if (factors.recency > 0.8) {
      reasons.push('Contenu récent et tendance');
    }
    
    if (factors.quality > 0.8) {
      reasons.push('Contenu de haute qualité');
    }
    
    if (factors.social > 0.6) {
      reasons.push('Créateur que vous suivez');
    }

    return reasons.length > 0 ? reasons : ['Recommandé pour vous'];
  }

  /**
   * Met à jour le profil utilisateur avec les nouvelles interactions
   */
  async updateUserInteractions(
    userId: string, 
    contentId: string, 
    action: 'like' | 'comment' | 'share' | 'view'
  ): Promise<void> {
    try {
      // Enregistrer l'interaction pour améliorer les futures recommandations
      // TODO: Implémenter avec base de données
      console.log(`User ${userId} performed ${action} on ${contentId}`);
    } catch (error) {
      console.error('Erreur mise à jour interactions:', error);
    }
  }

  /**
   * Récupère le profil utilisateur
   */
  private async getUserProfile(userId: string): Promise<UserProfile | null> {
    try {
      // TODO: Implémenter avec vraie base de données
      return {
        id: userId,
        interests: ['Musique', 'Mode', 'Art'],
        musicGenres: ['Rap Français', 'Hip-Hop'],
        fashionStyles: ['Streetwear', 'Urban'],
        interactions: {
          likes: [],
          comments: [],
          shares: [],
          views: []
        },
        preferences: {
          aiRecommendations: true,
          privacy: 'public'
        }
      };
    } catch (error) {
      console.error('Erreur récupération profil:', error);
      return null;
    }
  }

  /**
   * Récupère le contenu disponible
   */
  private async getAvailableContent(userId: string): Promise<ContentItem[]> {
    try {
      // TODO: Implémenter avec vraie base de données
      const mockContent: ContentItem[] = [
        {
          id: '1',
          type: 'post',
          authorId: 'author1',
          content: 'Nouveau single de rap français 🔥',
          tags: ['rap', 'français', 'musique'],
          category: 'music',
          engagement: { likes: 150, comments: 23, shares: 8, views: 1200 },
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h ago
          trending: true,
          quality: 0.8
        },
        {
          id: '2',
          type: 'look',
          authorId: 'author2',
          content: 'Look streetwear du jour ✨',
          tags: ['streetwear', 'mode', 'style'],
          category: 'fashion',
          engagement: { likes: 89, comments: 12, shares: 5, views: 750 },
          createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5h ago
          quality: 0.7
        }
      ];

      return mockContent;
    } catch (error) {
      console.error('Erreur récupération contenu:', error);
      return [];
    }
  }

  /**
   * Feed par défaut pour les utilisateurs sans profil
   */
  private async getDefaultFeed(limit: number, offset: number): Promise<FeedItem[]> {
    const defaultContent = await this.getAvailableContent('');
    return defaultContent.slice(offset, offset + limit).map(item => ({
      ...item,
      score: 0.5,
      reason: ['Contenu populaire'],
      relevanceFactors: {
        interest: 0.5,
        engagement: 0.5,
        recency: 0.5,
        quality: 0.5,
        social: 0.5,
        diversity: 0.5
      }
    }));
  }

  /**
   * Logs pour analytics
   */
  private logFeedGeneration(userId: string, feed: FeedItem[]): void {
    console.log(`Feed généré pour ${userId}: ${feed.length} éléments`);
    // TODO: Envoyer vers service analytics
  }

  /**
   * Analyse les tendances globales
   */
  async analyzeTrends(): Promise<{
    music: string[];
    fashion: string[];
    topics: string[];
  }> {
    try {
      // TODO: Analyser le contenu récent pour détecter les tendances
      return {
        music: ['Rap Français', 'Afro-Beat', 'Drill'],
        fashion: ['Streetwear', 'Y2K', 'Minimalist'],
        topics: ['Culture Urbaine', 'Art Digital', 'Lifestyle']
      };
    } catch (error) {
      console.error('Erreur analyse tendances:', error);
      return { music: [], fashion: [], topics: [] };
    }
  }
}

export const smartFeedService = new SmartFeedService();
export type { UserProfile, ContentItem, FeedItem };
