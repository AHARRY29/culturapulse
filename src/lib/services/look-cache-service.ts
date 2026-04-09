// @ts-nocheck
import prisma from '../prisma';
import { OpenAIService } from './openai-service';
import { generatePromptHash } from '../hashUtils';

// Types pour les recommandations de looks
export interface ClothingItem {
  type: string;
  brand: string;
  name: string;
  color: string;
  price: string;
  material?: string;
  imageUrl?: string;
  shopUrl?: string;
}

export interface LookRecommendation {
  title: string;
  description: string;
  style: string;
  occasion: string;
  season: string;
  items: ClothingItem[];
  tags: string[];
}

/**
 * Service pour gérer le cache des recommandations de looks
 */
export class LookCacheService {
  
  /**
   * Obtient une recommandation de look pour un utilisateur, utilisant le cache si disponible
   * @param userId ID de l'utilisateur
   * @param preferences Préférences vestimentaires de l'utilisateur
   * @returns Recommandation de look
   */
  static async getRecommendation(
    userId: string,
    preferences: {
      clothingStyles?: string[];
      favoriteColors?: string[];
      budget?: string;
      season?: string;
      [key: string]: any;
    }
  ): Promise<LookRecommendation> {
    // Générer un hash unique pour ce prompt et cet utilisateur
    const promptHash = generatePromptHash(userId, preferences);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Début de la journée

    // Chercher dans le cache
    const cachedResponse = await prisma.lookCache.findFirst({
      where: {
        userId,
        promptHash,
        date: {
          gte: today // Uniquement les caches d'aujourd'hui
        }
      },
    });

    // Si trouvé dans le cache, retourner directement
    if (cachedResponse) {
      try {
        return JSON.parse(cachedResponse.responseJSON) as LookRecommendation;
      } catch (error) {
        console.error('Erreur lors du parsing du cache:', error);
        // En cas d'erreur de parsing, on continue vers la génération
      }
    }

    // Sinon, générer une nouvelle recommandation avec OpenAI
    const recommendation = await this.generateFreshRecommendation(preferences);
    
    // Sauvegarder dans le cache
    await prisma.lookCache.create({
      data: {
        userId,
        promptHash,
        responseJSON: JSON.stringify(recommendation),
      }
    });

    return recommendation;
  }

  /**
   * Génère une nouvelle recommandation de look via OpenAI
   * @param preferences Préférences vestimentaires
   * @returns Recommandation de look
   */
  private static async generateFreshRecommendation(
    preferences: {
      clothingStyles?: string[];
      favoriteColors?: string[];
      budget?: string;
      season?: string;
      [key: string]: any;
    }
  ): Promise<LookRecommendation> {
    const styles = preferences.clothingStyles?.join(', ') || 'streetwear, urbain';
    const colors = preferences.favoriteColors?.join(', ') || 'noir, blanc, gris';
    const budget = preferences.budget || 'moyen';
    const season = preferences.season || 'toutes saisons';

    const systemPrompt = `Tu es un expert en mode streetwear et tendances urbaines.
    Tu es spécialisé dans la curation vestimentaire et la recommandation de looks personnalisés.`;
    
    const userPrompt = `Génère un look streetwear complet pour quelqu'un qui aime le style ${styles}, 
    préfère les couleurs ${colors}, avec un budget ${budget} et pour la saison ${season}.
    Réponds uniquement avec un objet JSON contenant:
    - title: nom créatif pour ce look
    - description: description du look en 1-2 phrases
    - style: style principal du look
    - occasion: occasion adaptée pour ce look
    - season: saison adaptée pour ce look
    - items: tableau de 4-5 objets avec {type, brand, name, color, price (format prix), material (optionnel)}
    - tags: tableau de 3-5 mots-clés décrivant le look`;

    try {
      const response = await OpenAIService.generateJSONCompletion<LookRecommendation>(
        systemPrompt,
        userPrompt
      );

      // Assurer que le format est correct
      return {
        title: response.title || 'Look streetwear personnalisé',
        description: response.description || 'Un ensemble streetwear adapté à vos préférences',
        style: response.style || 'Streetwear urbain',
        occasion: response.occasion || 'Casual quotidien',
        season: response.season || season,
        items: response.items?.slice(0, 5).map(item => ({
          type: item.type || 'Vêtement',
          brand: item.brand || 'Marque tendance',
          name: item.name || 'Pièce streetwear',
          color: item.color || 'Noir',
          price: item.price || '50€',
          material: item.material,
          imageUrl: item.imageUrl || '',
          shopUrl: item.shopUrl || ''
        })) || [],
        tags: response.tags?.slice(0, 5) || ['streetwear', 'urbain']
      };
    } catch (error) {
      console.error('Erreur lors de la génération de recommandation:', error);
      // Retourner un look par défaut en cas d'erreur
      return {
        title: 'Urban Minimalist',
        description: 'Style épuré avec des coupes oversize et des teintes neutres, parfait pour un look urbain décontracté.',
        style: 'Minimaliste',
        occasion: 'Quotidien',
        season: 'Toutes saisons',
        items: [
          { type: 'Veste', brand: 'Nike', name: 'Bomber Oversize', color: 'Noir', price: '129.99€', material: 'Polyester' },
          { type: 'Pantalon', brand: 'Carhartt', name: 'Baggy Cargo', color: 'Kaki', price: '89.99€', material: 'Coton' },
          { type: 'Chaussures', brand: 'Nike', name: 'Air Max', color: 'Blanc/Noir', price: '159.99€', material: 'Cuir/Mesh' },
          { type: 'Accessoire', brand: 'Urban Outfitters', name: 'Bonnet', color: 'Gris', price: '19.99€', material: 'Laine' }
        ],
        tags: ['minimaliste', 'streetwear', 'urbain', 'oversize']
      };
    }
  }

  /**
   * Force le rafraîchissement du cache pour un utilisateur
   * @param userId ID de l'utilisateur
   */
  static async refreshCache(userId: string): Promise<void> {
    // Supprimer toutes les entrées du cache pour cet utilisateur
    await prisma.lookCache.deleteMany({
      where: {
        userId
      }
    });
  }
}
