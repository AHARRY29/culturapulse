// @ts-nocheck
import prisma from '../prisma';
import { aiService } from './ai-service';
import { generatePromptHash } from '../hashUtils';

// Types pour les playlists
export interface Track {
  title: string;
  artist: string;
  duration?: string;
  thumbnail?: string;
  url?: string;
}

export interface PlaylistRecommendation {
  title: string;
  description: string;
  tracks: Track[];
  tags: string[];
}

/**
 * Service pour gérer le cache des recommandations de playlists
 */
export class PlaylistCacheService {
  
  /**
   * Obtient une recommandation de playlist pour un utilisateur, utilisant le cache si disponible
   * @param userId ID de l'utilisateur
   * @param preferences Préférences musicales de l'utilisateur
   * @returns Recommandation de playlist
   */
  static async getRecommendation(
    userId: string,
    preferences: {
      musicGenres?: string[];
      artists?: string[];
      [key: string]: any;
    }
  ): Promise<PlaylistRecommendation> {
    // Générer un hash unique pour ce prompt et cet utilisateur
    const promptHash = generatePromptHash(userId, preferences);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Début de la journée

    // Chercher dans le cache
    const cachedResponse = await prisma.playlistCache.findFirst({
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
        return JSON.parse(cachedResponse.responseJSON) as PlaylistRecommendation;
      } catch (error) {
        console.error('Erreur lors du parsing du cache:', error);
        // En cas d'erreur de parsing, on continue vers la génération
      }
    }

    // Sinon, générer une nouvelle recommandation avec OpenAI
    const recommendation = await this.generateFreshRecommendation(preferences);
    
    // Sauvegarder dans le cache
    await prisma.playlistCache.create({
      data: {
        userId,
        promptHash,
        responseJSON: JSON.stringify(recommendation),
      }
    });

    return recommendation;
  }

  /**
   * Génère une nouvelle recommandation de playlist via OpenAI
   * @param preferences Préférences musicales
   * @returns Recommandation de playlist
   */
  private static async generateFreshRecommendation(
    preferences: {
      musicGenres?: string[];
      artists?: string[];
      [key: string]: any;
    }
  ): Promise<PlaylistRecommendation> {
    const genres = preferences.musicGenres?.join(', ') || 'rap français, trap';
    const artists = preferences.artists?.join(', ') || '';

    const systemPrompt = `Tu es un expert en musique et particulièrement en rap français et musiques urbaines. 
    Tu es spécialisé dans la curation musicale et la recommandation de playlists personnalisées.`;
    
    const userPrompt = `Génère une playlist de 5 titres pour un fan de ${genres}${artists ? ` qui aime aussi ${artists}` : ''}. 
    La playlist doit avoir un thème cohérent et inclure des artistes pertinents.
    Réponds uniquement avec un objet JSON contenant:
    - title: titre créatif pour la playlist
    - description: description de la playlist en 1-2 phrases
    - tracks: tableau de 5 objets avec {title, artist, duration (format "m:ss"), thumbnail (vide), url (vide)}
    - tags: tableau de 3-5 mots-clés décrivant la playlist`;

    try {
      const response = await aiService.generatePlaylistRecommendation({
        musicGenres: preferences.musicGenres,
        artists: preferences.artists
      });

      // Assurer que le format est correct
      return {
        title: response.title || 'Playlist personnalisée',
        description: response.description || 'Une sélection adaptée à vos goûts musicaux',
        tracks: response.tracks?.slice(0, 5).map((track: any) => ({
          title: track.title || 'Titre inconnu',
          artist: track.artist || 'Artiste inconnu',
          duration: track.duration || '3:30',
          thumbnail: track.thumbnail || '',
          url: track.url || ''
        })) || [],
        tags: response.tags?.slice(0, 5) || ['rap français', 'urbain']
      };
    } catch (error) {
      console.error('Erreur lors de la génération de recommandation:', error);
      // Retourner une playlist par défaut en cas d'erreur
      return {
        title: 'Sélection Rap Français',
        description: 'Une playlist de secours avec des classiques du rap français',
        tracks: [
          { title: "Vague à l'âme", artist: 'Luidji', duration: '3:42' },
          { title: 'La Fête est Finie', artist: 'Orelsan', duration: '4:17' },
          { title: "Vie d'artiste", artist: 'Damso', duration: '3:29' },
          { title: 'Ténébreux', artist: 'Josman', duration: '2:58' },
          { title: 'Tout est bon', artist: 'Alpha Wann', duration: '3:34' },
        ],
        tags: ['rap français', 'classiques', 'urbain']
      };
    }
  }

  /**
   * Force le rafraîchissement du cache pour un utilisateur
   * @param userId ID de l'utilisateur
   */
  static async refreshCache(userId: string): Promise<void> {
    // Supprimer toutes les entrées du cache pour cet utilisateur
    await prisma.playlistCache.deleteMany({
      where: {
        userId
      }
    });
  }
}
