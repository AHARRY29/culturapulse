/**
 * Worldwide Cultural Heritage — Service IA unifié
 * Utilise le Vercel AI SDK avec Groq (gratuit) comme provider principal.
 * Fallback automatique sur des données de qualité si aucune clé n'est disponible.
 */

import { generateObject, generateText } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import { z } from 'zod';

// ── Schemas Zod pour les réponses IA structurées ─────────────────────────────

const MusicRecommendationSchema = z.object({
  title: z.string(),
  description: z.string(),
  tracks: z.array(
    z.object({
      title: z.string(),
      artist: z.string(),
      duration: z.string(),
      genre: z.string().optional(),
      mood: z.string().optional(),
    })
  ),
  tags: z.array(z.string()),
  culturalContext: z.string().optional(),
});

const FashionRecommendationSchema = z.object({
  name: z.string(),
  description: z.string(),
  style: z.string(),
  occasion: z.string(),
  season: z.string(),
  items: z.array(
    z.object({
      name: z.string(),
      category: z.string(),
      color: z.string(),
      brand: z.string().optional(),
      priceRange: z.string().optional(),
    })
  ),
  tags: z.array(z.string()),
  inspiration: z.string().optional(),
});

const CulturalDiscoverySchema = z.object({
  theme: z.string(),
  description: z.string(),
  regions: z.array(z.string()),
  items: z.array(
    z.object({
      title: z.string(),
      type: z.enum(['music', 'fashion', 'art', 'tradition', 'event']),
      description: z.string(),
      origin: z.string(),
      significance: z.string(),
    })
  ),
  tags: z.array(z.string()),
});

// ── Types exportés ────────────────────────────────────────────────────────────

export type MusicRecommendation = z.infer<typeof MusicRecommendationSchema>;
export type FashionRecommendation = z.infer<typeof FashionRecommendationSchema>;
export type CulturalDiscovery = z.infer<typeof CulturalDiscoverySchema>;

export interface AIServiceResult<T> {
  data: T;
  provider: 'groq' | 'fallback';
  model?: string;
  confidence: number;
}

// ── Factory Groq ──────────────────────────────────────────────────────────────

function createGroqClient() {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  return createGroq({ apiKey: key });
}

const GROQ_MODEL_FAST = 'llama-3.3-70b-versatile';
const GROQ_MODEL_LIGHT = 'llama-3.1-8b-instant';

// ── Service principal ─────────────────────────────────────────────────────────

class AIServiceClass {
  private groq = createGroqClient();

  private get isAvailable(): boolean {
    return this.groq !== null;
  }

  // ── Recommandations musicales ───────────────────────────────────────────────

  async generateMusicRecommendations(preferences: {
    musicGenres?: string[];
    artists?: string[];
    locale?: string;
  }): Promise<AIServiceResult<MusicRecommendation>> {
    const genres = preferences.musicGenres?.join(', ') ?? 'rap, jazz, afrobeat';
    const locale = preferences.locale ?? 'fr';

    if (this.groq) {
      try {
        const { object } = await generateObject({
          model: this.groq(GROQ_MODEL_FAST),
          schema: MusicRecommendationSchema,
          system: `Tu es un expert culturel musical international. Tu crées des playlists qui célèbrent la diversité musicale mondiale. Réponds en ${locale === 'fr' ? 'français' : 'anglais'}.`,
          prompt: `Crée une playlist de 5 titres représentant les meilleurs genres : ${genres}. Inclus des artistes de cultures diverses. Mets en valeur la richesse culturelle de chaque morceau.`,
          temperature: 0.8,
        });

        return { data: object, provider: 'groq', model: GROQ_MODEL_FAST, confidence: 0.92 };
      } catch (err) {
        console.error('[AIService] Groq music error:', err);
      }
    }

    return { data: this.fallbackMusic(genres), provider: 'fallback', confidence: 0.75 };
  }

  // ── Recommandations mode ────────────────────────────────────────────────────

  async generateFashionRecommendations(preferences: {
    clothingStyles?: string[];
    favoriteColors?: string[];
    season?: string;
    locale?: string;
  }): Promise<AIServiceResult<FashionRecommendation>> {
    const styles = preferences.clothingStyles?.join(', ') ?? 'streetwear';
    const season = preferences.season ?? 'automne';
    const locale = preferences.locale ?? 'fr';

    if (this.groq) {
      try {
        const { object } = await generateObject({
          model: this.groq(GROQ_MODEL_FAST),
          schema: FashionRecommendationSchema,
          system: `Tu es un expert en mode internationale et tendances culturelles. Tu connais les codes vestimentaires de chaque culture. Réponds en ${locale === 'fr' ? 'français' : 'anglais'}.`,
          prompt: `Crée un look ${styles} pour la saison ${season}. Le look doit s'inspirer de tendances culturelles globales et être accessible. Couleurs préférées : ${preferences.favoriteColors?.join(', ') ?? 'libre'}.`,
          temperature: 0.8,
        });

        return { data: object, provider: 'groq', model: GROQ_MODEL_FAST, confidence: 0.90 };
      } catch (err) {
        console.error('[AIService] Groq fashion error:', err);
      }
    }

    return { data: this.fallbackFashion(styles, season), provider: 'fallback', confidence: 0.75 };
  }

  // ── Découverte culturelle ───────────────────────────────────────────────────

  async generateCulturalDiscovery(params: {
    locale?: string;
    interests?: string[];
    region?: string;
  }): Promise<AIServiceResult<CulturalDiscovery>> {
    const locale = params.locale ?? 'fr';
    const interests = params.interests?.join(', ') ?? 'musique, mode, art';

    if (this.groq) {
      try {
        const { object } = await generateObject({
          model: this.groq(GROQ_MODEL_LIGHT),
          schema: CulturalDiscoverySchema,
          system: `Tu es un guide culturel mondial passionné par la diversité des cultures. Tu mets en lumière des expressions culturelles authentiques souvent méconnues. Réponds en ${locale === 'fr' ? 'français' : 'anglais'}.`,
          prompt: `Propose une découverte culturelle autour de : ${interests}${params.region ? ` focalisée sur ${params.region}` : ' couvrant plusieurs continents'}. Inclus 4 éléments culturels fascinants et peu connus.`,
          temperature: 0.9,
        });

        return { data: object, provider: 'groq', model: GROQ_MODEL_LIGHT, confidence: 0.88 };
      } catch (err) {
        console.error('[AIService] Groq cultural error:', err);
      }
    }

    return { data: this.fallbackCultural(), provider: 'fallback', confidence: 0.75 };
  }

  // ── Génération de texte libre ───────────────────────────────────────────────

  async generateText(prompt: string, systemPrompt?: string): Promise<string> {
    if (this.groq) {
      try {
        const { text } = await generateText({
          model: this.groq(GROQ_MODEL_LIGHT),
          system: systemPrompt ?? 'Tu es un assistant culturel expert en musique, mode et arts.',
          prompt,
          maxOutputTokens: 500,
        });
        return text;
      } catch (err) {
        console.error('[AIService] generateText error:', err);
      }
    }
    return 'Service IA temporairement indisponible. Réessaye dans quelques instants.';
  }

  // ── Status ──────────────────────────────────────────────────────────────────

  getStatus(): { available: boolean; provider: string } {
    return {
      available: this.isAvailable,
      provider: this.isAvailable ? 'groq-llama' : 'fallback',
    };
  }

  // ── Fallbacks de qualité ────────────────────────────────────────────────────

  private fallbackMusic(genres: string): MusicRecommendation {
    const playlists: MusicRecommendation[] = [
      {
        title: 'Cultures & Sons 2025',
        description: 'Un voyage musical à travers les scènes mondiales les plus vibrantes',
        tracks: [
          { title: "La Fête est Finie", artist: "Orelsan", duration: "4:17", genre: "Rap français", mood: "Mélancolique" },
          { title: "Djula", artist: "Aya Nakamura", duration: "3:12", genre: "Afropop", mood: "Festif" },
          { title: "A Milli", artist: "Burna Boy", duration: "3:45", genre: "Afrobeats", mood: "Puissant" },
          { title: "Mojo", artist: "Jorja Smith", duration: "3:28", genre: "R&B", mood: "Sensuel" },
          { title: "SAFAERA", artist: "Bad Bunny", duration: "4:52", genre: "Reggaeton", mood: "Explosif" },
        ],
        tags: ['mondial', 'diversité', 'tendances', genres],
        culturalContext: 'Sélection mondiale',
      },
      {
        title: 'Afrobeats x World',
        description: 'Le meilleur de la scène africaine contemporaine et ses influences mondiales',
        tracks: [
          { title: "Essence", artist: "Wizkid ft. Tems", duration: "3:49", genre: "Afrobeats" },
          { title: "Rush", artist: "Ayra Starr", duration: "2:55", genre: "Afropop" },
          { title: "Calm Down", artist: "Rema", duration: "3:37", genre: "Afrofusion" },
          { title: "Buga", artist: "Kizz Daniel", duration: "4:02", genre: "Afropop" },
          { title: "Ojuju", artist: "Seun Kuti", duration: "5:12", genre: "Afrobeat classique" },
        ],
        tags: ['afrobeats', 'afrique', 'mondial', 'énergie'],
        culturalContext: 'Afrique & Diaspora',
      },
    ];

    return playlists[Math.floor(Math.random() * playlists.length)];
  }

  private fallbackFashion(styles: string, season: string): FashionRecommendation {
    return {
      name: `Urban Culture ${season.charAt(0).toUpperCase() + season.slice(1)}`,
      description: `Look ${styles} inspiré des tendances mondiales pour ${season}`,
      style: styles,
      occasion: 'Quotidien créatif',
      season,
      items: [
        { name: 'Hoodie Oversize', category: 'Haut', color: 'Noir', brand: 'Essentials', priceRange: '50-80€' },
        { name: 'Cargo Pants Wide Leg', category: 'Bas', color: 'Kaki', brand: 'COS', priceRange: '60-100€' },
        { name: 'Sneakers Clean', category: 'Chaussures', color: 'Blanc', brand: 'New Balance', priceRange: '90-130€' },
        { name: 'Tote Bag Canvas', category: 'Accessoire', color: 'Naturel', brand: 'Muji', priceRange: '10-20€' },
      ],
      tags: [styles, season, 'accessible', 'tendance'],
      inspiration: 'Street style Tokyo × Paris',
    };
  }

  private fallbackCultural(): CulturalDiscovery {
    return {
      theme: 'Expressions Culturelles Mondiales',
      description: 'Un voyage à travers des formes artistiques authentiques de différentes cultures',
      regions: ['Afrique de l\'Ouest', 'Asie du Sud-Est', 'Amérique Latine', 'Europe du Nord'],
      items: [
        {
          title: 'Kora — Harpe africaine',
          type: 'music',
          description: 'Instrument à 21 cordes de l\'Afrique de l\'Ouest, pont entre tradition et modernité',
          origin: 'Guinée, Mali, Sénégal',
          significance: 'Voix des griots, gardiens de la mémoire orale africaine',
        },
        {
          title: 'Batik Javanais',
          type: 'fashion',
          description: 'Tissus teints à la cire chaude, chaque motif raconte une histoire',
          origin: 'Indonésie',
          significance: 'Patrimoine immatériel UNESCO depuis 2009',
        },
        {
          title: 'Cumbia Colombienne',
          type: 'music',
          description: 'Fusion afro-indigène-espagnole née sur les rives de la côte caraïbe',
          origin: 'Colombie',
          significance: 'Base de nombreux genres latino-américains modernes',
        },
        {
          title: 'Sámi Duodji',
          type: 'fashion',
          description: 'Artisanat traditionnel des peuples Sámi de Scandinavie',
          origin: 'Laponie (Norvège, Suède, Finlande)',
          significance: 'Pratique vivante qui unit identité et survie en milieu arctique',
        },
      ],
      tags: ['découverte', 'diversité', 'authenticité', 'patrimoine'],
    };
  }
}

// Singleton
export const aiService = new AIServiceClass();
