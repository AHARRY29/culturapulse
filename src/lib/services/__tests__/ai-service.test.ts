import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Vercel AI SDK avant l'import du service
vi.mock('ai', () => ({
  generateObject: vi.fn(),
  generateText: vi.fn(),
}));

vi.mock('@ai-sdk/groq', () => ({
  createGroq: vi.fn(() => vi.fn()),
}));

// Mock env vars
vi.stubEnv('GROQ_API_KEY', '');

import { aiService } from '../ai-service';
import { generateObject, generateText } from 'ai';

const mockGenerateObject = vi.mocked(generateObject);
const mockGenerateText = vi.mocked(generateText);

describe('AIService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('generateMusicRecommendations', () => {
    it('retourne des données fallback quand pas de clé API', async () => {
      const result = await aiService.generateMusicRecommendations({
        musicGenres: ['jazz', 'afrobeat'],
      });

      expect(result).toBeDefined();
      expect(result.provider).toBe('fallback');
      expect(result.data.tracks).toHaveLength(5);
      expect(result.data.title).toBeTruthy();
      expect(result.data.tags).toBeInstanceOf(Array);
    });

    it('la structure de données est valide', async () => {
      const result = await aiService.generateMusicRecommendations({});

      expect(result.data).toMatchObject({
        title: expect.any(String),
        description: expect.any(String),
        tracks: expect.arrayContaining([
          expect.objectContaining({
            title: expect.any(String),
            artist: expect.any(String),
            duration: expect.any(String),
          }),
        ]),
        tags: expect.any(Array),
      });
    });

    it('la confidence est entre 0 et 1', async () => {
      const result = await aiService.generateMusicRecommendations({});
      expect(result.confidence).toBeGreaterThan(0);
      expect(result.confidence).toBeLessThanOrEqual(1);
    });
  });

  describe('generateFashionRecommendations', () => {
    it('retourne des données fallback valides', async () => {
      const result = await aiService.generateFashionRecommendations({
        clothingStyles: ['streetwear'],
        season: 'automne',
      });

      expect(result.provider).toBe('fallback');
      expect(result.data.items.length).toBeGreaterThan(0);
      expect(result.data.name).toBeTruthy();
      expect(result.data.style).toContain('streetwear');
    });

    it('inclut la saison dans la réponse', async () => {
      const result = await aiService.generateFashionRecommendations({
        season: 'hiver',
      });

      expect(result.data.season).toBe('hiver');
    });
  });

  describe('generateCulturalDiscovery', () => {
    it('retourne une découverte culturelle valide', async () => {
      const result = await aiService.generateCulturalDiscovery({
        locale: 'fr',
        interests: ['musique', 'mode'],
      });

      expect(result.provider).toBe('fallback');
      expect(result.data.items).toHaveLength(4);
      expect(result.data.regions).toBeInstanceOf(Array);
      expect(result.data.theme).toBeTruthy();
    });

    it('les items ont le bon type', async () => {
      const result = await aiService.generateCulturalDiscovery({});
      const validTypes = ['music', 'fashion', 'art', 'tradition', 'event'];

      result.data.items.forEach((item) => {
        expect(validTypes).toContain(item.type);
      });
    });
  });

  describe('getStatus', () => {
    it('indique le provider disponible', () => {
      const status = aiService.getStatus();
      expect(status).toHaveProperty('available');
      expect(status).toHaveProperty('provider');
      expect(typeof status.available).toBe('boolean');
    });
  });
});
