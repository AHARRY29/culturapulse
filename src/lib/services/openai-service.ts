import OpenAI from 'openai';

// Vérifier si la clé API est disponible
const hasOpenAIKey = !!process.env.OPENAI_API_KEY;

// Initialisation du client OpenAI seulement si la clé est disponible
const openai = hasOpenAIKey ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

/**
 * Service pour gérer les appels à l'API OpenAI
 */
export class OpenAIService {
  /**
   * Génère une réponse IA à partir d'un prompt
   * @param systemPrompt Instructions pour le comportement de l'IA
   * @param userPrompt Requête utilisateur
   * @returns Chaîne de caractères contenant la réponse de l'IA
   */
  static async generateCompletion(
    systemPrompt: string,
    userPrompt: string
  ): Promise<string> {
    // Mode fallback si pas de clé API
    if (!hasOpenAIKey || !openai) {
      console.warn('Clé API OpenAI manquante, utilisation du mode fallback');
      return 'Réponse générée en mode fallback. Configurez OPENAI_API_KEY pour utiliser l\'IA.';
    }

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo-0125', // Version plus récente et moins coûteuse
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 800,
        top_p: 1,
      });

      return response.choices[0]?.message?.content || '';
    } catch (error: any) {
      console.error('Erreur OpenAI:', error);
      throw new Error(`Erreur lors de la génération IA: ${error.message}`);
    }
  }

  /**
   * Génère une réponse IA au format JSON
   * @param systemPrompt Instructions pour le comportement de l'IA
   * @param userPrompt Requête utilisateur
   * @returns Objet JSON parsé depuis la réponse de l'IA
   */
  static async generateJSONCompletion<T>(
    systemPrompt: string,
    userPrompt: string
  ): Promise<T> {
    // Mode fallback si pas de clé API
    if (!hasOpenAIKey || !openai) {
      console.warn('Clé API OpenAI manquante, utilisation de données de test');
      
      // Retourner des données de test selon le type de requête
      if (userPrompt.includes('playlist')) {
        return {
          title: 'Playlist Test - Rap Français',
          description: 'Une sélection de rap français pour tester l\'interface',
          tracks: [
            { title: 'Test Track 1', artist: 'Artiste Test 1', duration: '3:30' },
            { title: 'Test Track 2', artist: 'Artiste Test 2', duration: '4:15' },
            { title: 'Test Track 3', artist: 'Artiste Test 3', duration: '3:45' },
            { title: 'Test Track 4', artist: 'Artiste Test 4', duration: '4:00' },
            { title: 'Test Track 5', artist: 'Artiste Test 5', duration: '3:20' }
          ],
          tags: ['rap français', 'test', 'urbain']
        } as T;
      } else if (userPrompt.includes('look') || userPrompt.includes('vêtement')) {
        return {
          name: 'Look Test - Street Style',
          description: 'Un look streetwear pour tester l\'interface',
          style: 'Streetwear',
          occasion: 'Décontracté',
          season: 'Automne',
          items: [
            { name: 'T-shirt Test', category: 'Haut', color: 'Noir', brand: 'Test Brand' },
            { name: 'Jean Test', category: 'Bas', color: 'Bleu', brand: 'Test Denim' },
            { name: 'Sneakers Test', category: 'Chaussures', color: 'Blanc', brand: 'Test Shoes' }
          ],
          tags: ['streetwear', 'test', 'urbain']
        } as T;
      }
      
      return {} as T;
    }

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo-0125',
        messages: [
          { role: 'system', content: `${systemPrompt} Tu DOIS répondre uniquement en JSON valide.` },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 800,
        response_format: { type: 'json_object' }, // Force le format JSON
      });

      const content = response.choices[0]?.message?.content || '{}';
      return JSON.parse(content) as T;
    } catch (error: any) {
      console.error('Erreur OpenAI JSON:', error);
      throw new Error(`Erreur lors de la génération JSON IA: ${error.message}`);
    }
  }
}
