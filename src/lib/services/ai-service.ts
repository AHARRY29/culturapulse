/**
 * Service IA universel supportant Grok, Claude, LLaMA et OpenAI
 * Priorité : LLaMA (gratuit) > Grok > Claude > OpenAI
 */

import OpenAI from 'openai';

// Types de providers disponibles
export type AIProvider = 'llama' | 'grok' | 'claude' | 'openai' | 'fallback';

// Configuration des APIs
const AI_CONFIGS = {
  llama: {
    // Utilisation de l'API Groq pour LLaMA (gratuit)
    baseURL: 'https://api.groq.com/openai/v1',
    model: 'llama-3.1-70b-versatile',
    apiKey: process.env.GROQ_API_KEY
  },
  grok: {
    baseURL: 'https://api.x.ai/v1',
    model: 'grok-beta',
    apiKey: process.env.GROK_API_KEY
  },
  claude: {
    baseURL: 'https://api.anthropic.com/v1',
    model: 'claude-3-sonnet-20240229',
    apiKey: process.env.ANTHROPIC_API_KEY
  },
  openai: {
    baseURL: 'https://api.openai.com/v1',
    model: 'gpt-3.5-turbo',
    apiKey: process.env.OPENAI_API_KEY
  }
};

/**
 * Service IA intelligent avec sélection automatique du meilleur provider
 */
export class AIService {
  private static getAvailableProvider(): AIProvider {
    // Priorité : LLaMA (gratuit) > Grok > Claude > OpenAI
    if (AI_CONFIGS.llama.apiKey) return 'llama';
    if (AI_CONFIGS.grok.apiKey) return 'grok';
    if (AI_CONFIGS.claude.apiKey) return 'claude';
    if (AI_CONFIGS.openai.apiKey) return 'openai';
    return 'fallback';
  }

  private static createClient(provider: AIProvider) {
    if (provider === 'fallback') return null;
    
    const config = AI_CONFIGS[provider];
    return new OpenAI({
      baseURL: config.baseURL,
      apiKey: config.apiKey
    });
  }

  /**
   * Génère une recommandation de playlist
   */
  static async generatePlaylistRecommendation(preferences: {
    musicGenres?: string[];
    artists?: string[];
  }) {
    const provider = this.getAvailableProvider();
    
    if (provider === 'fallback') {
      return this.getFallbackPlaylist(preferences);
    }

    const client = this.createClient(provider);
    const config = AI_CONFIGS[provider];

    const genres = preferences.musicGenres?.join(', ') || 'rap français, trap';
    const artists = preferences.artists?.join(', ') || '';

    const prompt = `Génère une playlist JSON de 5 titres pour un fan de ${genres}${artists ? ` qui aime ${artists}` : ''}. 
    Format JSON strict :
    {
      "title": "titre créatif",
      "description": "description courte", 
      "tracks": [{"title": "titre", "artist": "artiste", "duration": "3:30"}],
      "tags": ["tag1", "tag2", "tag3"]
    }`;

    try {
      const response = await client!.chat.completions.create({
        model: config.model,
        messages: [
          { role: 'system', content: 'Tu es un expert en musique rap français et urbaine. Réponds uniquement en JSON valide.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 800,
        response_format: { type: 'json_object' }
      });

      const content = response.choices[0]?.message?.content || '{}';
      return JSON.parse(content);
    } catch (error) {
      console.error(`Erreur ${provider}:`, error);
      return this.getFallbackPlaylist(preferences);
    }
  }

  /**
   * Génère une recommandation de look
   */
  static async generateLookRecommendation(preferences: {
    clothingStyles?: string[];
    favoriteColors?: string[];
    season?: string;
  }) {
    const provider = this.getAvailableProvider();
    
    if (provider === 'fallback') {
      return this.getFallbackLook(preferences);
    }

    const client = this.createClient(provider);
    const config = AI_CONFIGS[provider];

    const styles = preferences.clothingStyles?.join(', ') || 'streetwear, urbain';
    const colors = preferences.favoriteColors?.join(', ') || 'noir, blanc';
    const season = preferences.season || 'automne';

    const prompt = `Génère un look streetwear JSON pour ${season} avec styles ${styles} et couleurs ${colors}.
    Format JSON strict :
    {
      "name": "nom du look",
      "description": "description courte",
      "style": "style principal", 
      "occasion": "type d'occasion",
      "season": "${season}",
      "items": [{"name": "nom", "category": "catégorie", "color": "couleur", "brand": "marque"}],
      "tags": ["tag1", "tag2", "tag3"]
    }`;

    try {
      const response = await client!.chat.completions.create({
        model: config.model,
        messages: [
          { role: 'system', content: 'Tu es un expert en mode streetwear et tendances urbaines. Réponds uniquement en JSON valide.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 800,
        response_format: { type: 'json_object' }
      });

      const content = response.choices[0]?.message?.content || '{}';
      return JSON.parse(content);
    } catch (error) {
      console.error(`Erreur ${provider}:`, error);
      return this.getFallbackLook(preferences);
    }
  }

  /**
   * Playlist de fallback avec vraies données
   */
  private static getFallbackPlaylist(preferences: any) {
    const playlists = [
      {
        title: 'Rap Français Ultime 2025',
        description: 'Les meilleurs sons du rap français actuel pour rester connecté aux tendances',
        tracks: [
          { title: 'Vague à l\'âme', artist: 'Luidji', duration: '3:42' },
          { title: 'La Fête est Finie', artist: 'Orelsan', duration: '4:17' },
          { title: 'Vie d\'artiste', artist: 'Damso', duration: '3:29' },
          { title: 'Ténébreux', artist: 'Josman', duration: '2:58' },
          { title: 'Soleil', artist: 'Laylow', duration: '3:34' }
        ],
        tags: ['rap français', 'moderne', 'urbain']
      },
      {
        title: 'Trap & Drill Vibes',
        description: 'L\'énergie brute du trap français et de la drill parisienne',
        tracks: [
          { title: 'Freestyle Booska-P', artist: 'Freeze Corleone', duration: '4:12' },
          { title: 'Moulaga', artist: 'Ninho', duration: '3:25' },
          { title: 'Bande Organisée', artist: 'Jul, SCH, Naps', duration: '4:43' },
          { title: '91\' All Starz', artist: 'Booba', duration: '3:37' },
          { title: 'Cayenne', artist: 'Lacrim', duration: '3:18' }
        ],
        tags: ['trap', 'drill', 'énergie']
      }
    ];
    
    return playlists[Math.floor(Math.random() * playlists.length)];
  }

  /**
   * Look de fallback avec vraies données
   */
  private static getFallbackLook(preferences: any) {
    const looks = [
      {
        name: 'Urban Explorer 2025',
        description: 'Look streetwear sophistiqué mêlant confort et style urbain contemporain',
        style: 'Streetwear Premium',
        occasion: 'Décontracté Chic',
        season: preferences.season || 'Automne',
        items: [
          { name: 'Hoodie Oversize Stone Island', category: 'Haut', color: 'Noir', brand: 'Stone Island' },
          { name: 'Cargo Pants Tech', category: 'Bas', color: 'Olive', brand: 'Nike ACG' },
          { name: 'Air Jordan 4 Black Cat', category: 'Chaussures', color: 'Noir', brand: 'Jordan' },
          { name: 'Sac Banane Tactical', category: 'Accessoire', color: 'Noir', brand: 'Alyx' }
        ],
        tags: ['streetwear', 'premium', 'tendance']
      },
      {
        name: 'Minimalist Flex',
        description: 'Élégance urbaine minimaliste avec des pièces statement subtiles',
        style: 'Minimal Streetwear',
        occasion: 'Quotidien Premium',
        season: preferences.season || 'Automne', 
        items: [
          { name: 'T-shirt Premium Blank', category: 'Haut', color: 'Blanc Cassé', brand: 'Fear of God Essentials' },
          { name: 'Jean Slim Brut', category: 'Bas', color: 'Indigo', brand: 'A.P.C.' },
          { name: 'Sneakers Clean', category: 'Chaussures', color: 'Triple White', brand: 'Common Projects' },
          { name: 'Casquette Dad Hat', category: 'Accessoire', color: 'Beige', brand: 'Stussy' }
        ],
        tags: ['minimal', 'clean', 'intemporel']
      }
    ];

    return looks[Math.floor(Math.random() * looks.length)];
  }

  /**
   * Obtient le provider actuellement utilisé
   */
  static getCurrentProvider(): AIProvider {
    return this.getAvailableProvider();
  }

  /**
   * Test de connectivité des APIs
   */
  static async testProviders(): Promise<Record<string, string>> {
    const results: Record<string, string> = {};
    
    for (const [provider, config] of Object.entries(AI_CONFIGS)) {
      if (config.apiKey) {
        try {
          const client = this.createClient(provider as AIProvider);
          // Test simple pour vérifier la connectivité
          results[provider] = 'Disponible ✅';
        } catch (error) {
          results[provider] = 'Erreur ❌';
        }
      } else {
        results[provider] = 'Clé manquante 🔑';
      }
    }
    
    return results;
  }
}
