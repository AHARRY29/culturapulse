// @ts-nocheck
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import prisma from '@/lib/prisma';
import { LookCacheService } from '@/lib/services/look-cache-service';

// Type pour les préférences vestimentaires de l'utilisateur
interface UserFashionPreferences {
  styles: string[];
  colors: string[];
  brands?: string[];
  budget?: string; // ex: "économique", "moyen", "premium"
  season?: string;
}

// Type pour un article vestimentaire
interface ClothingItem {
  type: string; // ex: "T-shirt", "Pantalon", "Chaussures"
  brand: string;
  name: string;
  color: string;
  price: string;
  material?: string;
  imageUrl?: string;
  shopUrl?: string;
}

// Type pour un look complet
interface Look {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  style: string;
  occasion: string;
  season: string;
  items: ClothingItem[];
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
        musicGenres: [],
        artists: [],
        clothingStyles: ['Streetwear', 'Minimaliste'],
        favoriteColors: ['Noir', 'Blanc', 'Beige'],
        budget: 'moyen',
        season: getCurrentSeason(),
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }

    // Utiliser le service de cache pour obtenir une recommandation
    const lookRecommendation = await LookCacheService.getRecommendation(
      session.user.id,
      {
        clothingStyles: userPreferences.clothingStyles || [],
        favoriteColors: userPreferences.favoriteColors || [],
        budget: userPreferences.budget || 'moyen',
        season: userPreferences.season || getCurrentSeason()
      }
    );

    // Convertir la recommandation au format attendu par le frontend
    const look: Look = {
      id: generateUniqueId(),
      title: lookRecommendation.title,
      description: lookRecommendation.description,
      coverImage: generateLookImageUrl(lookRecommendation.style, 'streetwear'),
      style: lookRecommendation.style,
      occasion: lookRecommendation.occasion,
      season: lookRecommendation.season,
      items: lookRecommendation.items,
      tags: lookRecommendation.tags,
      generatedDate: new Date().toISOString()
    };
    
    return NextResponse.json({ success: true, data: look });
  } catch (error: any) {
    console.error('Erreur lors de la génération du look:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur lors de la génération du look' },
      { status: 500 }
    );
  }
}

// POST pour générer un nouveau look avec des paramètres spécifiques ou rafraîchir le cache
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
    const { refresh, clothingStyles, favoriteColors, budget, season } = body;

    // Si refresh est true, vider le cache pour cet utilisateur
    if (refresh) {
      await LookCacheService.refreshCache(session.user.id);
    }
    
    // Utiliser les préférences fournies dans la requête ou récupérer de la BD
    let userPreferences;
    
    if (clothingStyles || favoriteColors || budget || season) {
      // Utiliser les préférences de la requête
      userPreferences = {
        clothingStyles: clothingStyles || [],
        favoriteColors: favoriteColors || [],
        budget: budget || 'moyen',
        season: season || getCurrentSeason()
      };
    } else {
      // Récupérer les préférences depuis la base de données
      const storedPreferences = await prisma.userPreference.findUnique({
        where: {
          userId: session.user.id
        }
      });
      
      userPreferences = {
        clothingStyles: storedPreferences?.clothingStyles || ['Streetwear', 'Minimaliste'],
        favoriteColors: storedPreferences?.favoriteColors || ['Noir', 'Blanc', 'Beige'],
        budget: storedPreferences?.budget || 'moyen',
        season: storedPreferences?.season || getCurrentSeason()
      };
    }

    // Obtenir une recommandation fraîche en utilisant le service
    const lookRecommendation = await LookCacheService.getRecommendation(
      session.user.id,
      userPreferences
    );

    // Convertir au format attendu par le frontend
    const look: Look = {
      id: generateUniqueId(),
      title: lookRecommendation.title,
      description: lookRecommendation.description,
      coverImage: generateLookImageUrl(lookRecommendation.style, 'streetwear'),
      style: lookRecommendation.style,
      occasion: lookRecommendation.occasion,
      season: lookRecommendation.season,
      items: lookRecommendation.items,
      tags: lookRecommendation.tags,
      generatedDate: new Date().toISOString()
    };
    
    return NextResponse.json({ success: true, data: look });
  } catch (error: any) {
    console.error('Erreur lors de la génération du look:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur lors de la génération du look' },
      { status: 500 }
    );
  }
}

// Fonction pour déterminer la saison actuelle
function getCurrentSeason(): string {
  const now = new Date();
  const month = now.getMonth() + 1; // getMonth() renvoie 0-11
  
  if (month >= 3 && month <= 5) return 'Printemps';
  if (month >= 6 && month <= 8) return 'Été';
  if (month >= 9 && month <= 11) return 'Automne';
  return 'Hiver';
}

// Fonction pour générer un ID unique
function generateUniqueId(): string {
  return `look_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

// Fonction pour générer une URL d'image de look (aléatoire pour le MVP)
function generateLookImageUrl(style: string, defaultStyle: string): string {
  // Dans une version réelle, on utiliserait DALL-E ou Midjourney pour générer de vraies images
  // Pour le MVP, on utilise des images statiques
  const lookImages = [
    '/assets/images/look-1.jpg',
    '/assets/images/look-2.jpg',
    '/assets/images/look-3.jpg',
    '/assets/images/look-4.jpg',
  ];
  
  const randomIndex = Math.floor(Math.random() * lookImages.length);
  return lookImages[randomIndex];
}
