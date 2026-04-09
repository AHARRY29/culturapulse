/**
 * Worldwide Cultural Heritage — Service Last.fm
 * API gratuite : 1M requêtes/mois, pas d'auth utilisateur requise.
 * Inscription gratuite sur https://www.last.fm/api/account/create
 */

const BASE_URL = 'https://ws.audioscrobbler.com/2.0';
// API key read at call time for testability

// ── Types ─────────────────────────────────────────────────────────────────────

export interface LastFmTrack {
  name: string;
  artist: string | { name: string };
  duration?: string;
  playcount?: string;
  listeners?: string;
  url?: string;
  image?: Array<{ '#text': string; size: string }>;
}

export interface LastFmArtist {
  name: string;
  listeners?: string;
  playcount?: string;
  url?: string;
  image?: Array<{ '#text': string; size: string }>;
  tags?: { tag: Array<{ name: string }> };
  bio?: { summary: string };
}

export interface LastFmTag {
  name: string;
  count?: number;
  reach?: number;
}

// ── Helper ────────────────────────────────────────────────────────────────────

async function lastFmFetch<T>(params: Record<string, string>): Promise<T | null> {
  const API_KEY = process.env.LASTFM_API_KEY ?? '';
  if (!API_KEY) {
    console.warn('[LastFm] LASTFM_API_KEY non configuré — données indisponibles');
    return null;
  }

  const url = new URL(BASE_URL);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('format', 'json');
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: 3600 }, // Cache Next.js 1h
    });

    if (!res.ok) {
      console.error('[LastFm] HTTP error:', res.status);
      return null;
    }

    const data = await res.json() as Record<string, unknown>;

    // Last.fm retourne les erreurs dans le corps
    if ('error' in data) {
      console.error('[LastFm] API error:', data.message);
      return null;
    }

    return data as T;
  } catch (err) {
    console.error('[LastFm] Fetch error:', err);
    return null;
  }
}

// ── Service ───────────────────────────────────────────────────────────────────

class LastFmService {
  /**
   * Top morceaux par tag/genre
   */
  async getTopTracksByTag(tag: string, limit = 10): Promise<LastFmTrack[]> {
    const data = await lastFmFetch<{ tracks: { track: LastFmTrack[] } }>({
      method: 'tag.getTopTracks',
      tag,
      limit: String(limit),
    });

    return data?.tracks?.track ?? [];
  }

  /**
   * Top artistes par tag/genre
   */
  async getTopArtistsByTag(tag: string, limit = 10): Promise<LastFmArtist[]> {
    const data = await lastFmFetch<{ topartists: { artist: LastFmArtist[] } }>({
      method: 'tag.getTopArtists',
      tag,
      limit: String(limit),
    });

    return data?.topartists?.artist ?? [];
  }

  /**
   * Artistes similaires
   */
  async getSimilarArtists(artist: string, limit = 6): Promise<LastFmArtist[]> {
    const data = await lastFmFetch<{ similarartists: { artist: LastFmArtist[] } }>({
      method: 'artist.getSimilar',
      artist,
      limit: String(limit),
      autocorrect: '1',
    });

    return data?.similarartists?.artist ?? [];
  }

  /**
   * Info détaillée sur un artiste
   */
  async getArtistInfo(artist: string): Promise<LastFmArtist | null> {
    const data = await lastFmFetch<{ artist: LastFmArtist }>({
      method: 'artist.getInfo',
      artist,
      autocorrect: '1',
    });

    return data?.artist ?? null;
  }

  /**
   * Top morceaux d'un artiste
   */
  async getArtistTopTracks(artist: string, limit = 5): Promise<LastFmTrack[]> {
    const data = await lastFmFetch<{ toptracks: { track: LastFmTrack[] } }>({
      method: 'artist.getTopTracks',
      artist,
      limit: String(limit),
      autocorrect: '1',
    });

    return data?.toptracks?.track ?? [];
  }

  /**
   * Tags culturels mondiaux tendance
   */
  async getTopTags(limit = 20): Promise<LastFmTag[]> {
    const data = await lastFmFetch<{ toptags: { tag: LastFmTag[] } }>({
      method: 'chart.getTopTags',
      limit: String(limit),
    });

    return data?.toptags?.tag ?? [];
  }

  /**
   * Recherche d'artistes
   */
  async searchArtists(query: string, limit = 8): Promise<LastFmArtist[]> {
    const data = await lastFmFetch<{ results: { artistmatches: { artist: LastFmArtist[] } } }>({
      method: 'artist.search',
      artist: query,
      limit: String(limit),
    });

    return data?.results?.artistmatches?.artist ?? [];
  }

  /**
   * Vérifie si le service est configuré
   */
  isConfigured(): boolean {
    return Boolean(process.env.LASTFM_API_KEY);
  }
}

export const lastFmService = new LastFmService();
