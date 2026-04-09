// @ts-nocheck
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import prisma from '@/lib/prisma';
import { PlaylistCacheService, PlaylistRecommendation } from '@/lib/services/playlist-cache-service';

// Type pour les préférences utilisateur
interface UserPreferences {
  musicGenres: string[];
  artistsLiked: string[];
  mood?: string;
}

// Type pour une piste musicale
interface Track {
  title: string;
  artist: string;
  album?: string;
  year?: string;
  genre?: string;
  streamingLink?: string;
  coverImage?: string;
}

// Type pour une playlist générée
interface Playlist {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  tracks: Track[];
  mood: string;
  tags: string[];
  generatedDate: string;
}

export async function GET() {
  // Vérifier l'authentification
  const session = await getServerSession(getAuthOptions());
  if (!session) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  // Vérifier que l'ID utilisateur existe
  if (!session.user?.id) {
    return NextResponse.json(
      { error: 'ID utilisateur manquant' },
      { status: 400 }
    );
  }

  try {
    // Récupérer les préférences utilisateur depuis la base de données
    // ou utiliser des préférences par défaut si non disponibles
    let userPreferences = await prisma.userPreference.findUnique({
      where: {
        userId: session.user.id
      }
    });

    // Préférences par défaut si l'utilisateur n'a pas encore défini ses préférences
    if (!userPreferences) {
      userPreferences = {
        id: 'default',
        userId: session.user.id,
        musicGenres: ['Rap Français', 'Trap', 'R&B'],
        artists: ['Nekfeu', 'Damso', 'Laylow'],
        clothingStyles: [],
        favoriteColors: [],
        budget: null,
        season: null,
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }

    // Utiliser le service de cache pour obtenir une recommandation
    const playlistRecommendation = await PlaylistCacheService.getRecommendation(
      session.user.id,
      {
        musicGenres: userPreferences.musicGenres,
        artists: userPreferences.artists
      }
    );

    // Convertir la recommandation au format attendu par le frontend
    const playlist: Playlist = {
      id: generateUniqueId(),
      name: playlistRecommendation.title,
      description: playlistRecommendation.description,
      coverImage: generateCoverImageUrl(playlistRecommendation.title, playlistRecommendation.tags[0] || 'rap'),
      tracks: playlistRecommendation.tracks.map(track => ({
        title: track.title,
        artist: track.artist,
        coverImage: track.thumbnail || '/assets/images/default-track.jpg'
      })),
      mood: playlistRecommendation.tags[0] || 'Énergique',
      tags: playlistRecommendation.tags,
      generatedDate: new Date().toISOString()
    };
    
    return NextResponse.json({ success: true, data: playlist });
  } catch (error: any) {
    console.error('Erreur lors de la génération de la playlist:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur lors de la génération de la playlist' },
      { status: 500 }
    );
  }
}

// POST pour générer une nouvelle playlist avec des paramètres spécifiques ou rafraîchir le cache
export async function POST(request: Request) {
  const session = await getServerSession(getAuthOptions());
  if (!session) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  // Vérifier que l'ID utilisateur existe
  if (!session.user?.id) {
    return NextResponse.json(
      { error: 'ID utilisateur manquant' },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();
    const { refresh, musicGenres, artists } = body;

    // Si refresh est true, vider le cache pour cet utilisateur
    if (refresh) {
      await PlaylistCacheService.refreshCache(session.user.id);
    }
    
    // Utiliser les préférences fournies dans la requête ou récupérer de la BD
    let userPreferences;
    
    if (musicGenres || artists) {
      // Utiliser les préférences de la requête
      userPreferences = {
        musicGenres: musicGenres || [],
        artists: artists || []
      };
    } else {
      // Récupérer les préférences depuis la base de données
      const storedPreferences = await prisma.userPreference.findUnique({
        where: {
          userId: session.user.id
        }
      });
      
      userPreferences = {
        musicGenres: storedPreferences?.musicGenres || ['Rap Français', 'Trap'],
        artists: storedPreferences?.artists || []
      };
    }

    // Obtenir une recommandation fraîche en utilisant le service
    const playlistRecommendation = await PlaylistCacheService.getRecommendation(
      session.user.id,
      userPreferences
    );

    // Convertir au format attendu par le frontend
    const playlist: Playlist = {
      id: generateUniqueId(),
      name: playlistRecommendation.title,
      description: playlistRecommendation.description,
      coverImage: generateCoverImageUrl(playlistRecommendation.title, playlistRecommendation.tags[0] || 'rap'),
      tracks: playlistRecommendation.tracks.map(track => ({
        title: track.title,
        artist: track.artist,
        coverImage: track.thumbnail || '/assets/images/default-track.jpg'
      })),
      mood: playlistRecommendation.tags[0] || 'Énergique',
      tags: playlistRecommendation.tags,
      generatedDate: new Date().toISOString()
    };
    
    return NextResponse.json({ success: true, data: playlist });
  } catch (error: any) {
    console.error('Erreur lors de la génération de la playlist:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur lors de la génération de la playlist' },
      { status: 500 }
    );
  }
}

// Fonction pour générer un ID unique
function generateUniqueId(): string {
  return `playlist_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

// Fonction pour générer une URL d'image de couverture (aléatoire pour le MVP)
function generateCoverImageUrl(name: string, genre: string): string {
  // Dans une version réelle, on utiliserait DALL-E ou Midjourney pour générer de vraies couvertures
  // Pour le MVP, on utilise des images statiques
  const coverImages = [
    '/assets/images/playlist-cover-1.jpg',
    '/assets/images/playlist-cover-2.jpg',
    '/assets/images/playlist-cover-3.jpg',
    '/assets/images/playlist-cover-4.jpg',
  ];
  
  const randomIndex = Math.floor(Math.random() * coverImages.length);
  return coverImages[randomIndex];
}
