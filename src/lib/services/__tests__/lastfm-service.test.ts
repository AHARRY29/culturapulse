import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock fetch globalement
const mockFetch = vi.fn();
global.fetch = mockFetch;

// Environnement sans clé API par défaut
vi.stubEnv('LASTFM_API_KEY', '');

import { lastFmService } from '../lastfm-service';

describe('LastFmService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('isConfigured()', () => {
    it('retourne false sans clé API', () => {
      vi.stubEnv('LASTFM_API_KEY', '');
      expect(lastFmService.isConfigured()).toBe(false);
    });
  });

  describe('getTopTracksByTag()', () => {
    it('retourne un tableau vide sans clé API', async () => {
      const result = await lastFmService.getTopTracksByTag('jazz');
      expect(result).toEqual([]);
      expect(mockFetch).not.toHaveBeenCalled();
    });

    it('parse correctement la réponse API', async () => {
      vi.stubEnv('LASTFM_API_KEY', 'test-key');

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          tracks: {
            track: [
              { name: 'Take Five', artist: 'Dave Brubeck', duration: '324' },
              { name: 'So What', artist: 'Miles Davis', duration: '555' },
            ],
          },
        }),
      });

      const result = await lastFmService.getTopTracksByTag('jazz', 2);
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('Take Five');
    });

    it("retourne [] si l'API répond une erreur", async () => {
      vi.stubEnv('LASTFM_API_KEY', 'test-key');

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ error: 6, message: 'Tag not found' }),
      });

      const result = await lastFmService.getTopTracksByTag('inexistant');
      expect(result).toEqual([]);
    });

    it('retourne [] en cas de réseau down', async () => {
      vi.stubEnv('LASTFM_API_KEY', 'test-key');
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      const result = await lastFmService.getTopTracksByTag('jazz');
      expect(result).toEqual([]);
    });
  });

  describe('getSimilarArtists()', () => {
    it('retourne les artistes similaires correctement', async () => {
      vi.stubEnv('LASTFM_API_KEY', 'test-key');

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          similarartists: {
            artist: [
              { name: 'Coltrane', listeners: '500000' },
              { name: 'Bill Evans', listeners: '300000' },
            ],
          },
        }),
      });

      const result = await lastFmService.getSimilarArtists('Miles Davis', 2);
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('Coltrane');
    });
  });
});
