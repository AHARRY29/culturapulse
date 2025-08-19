import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import prisma from '@/lib/prisma';

// GET - Récupère les préférences de l'utilisateur authentifié
export async function GET() {
  const session = await getServerSession(getAuthOptions());
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  try {
    // Chercher les préférences de l'utilisateur
    const preferences = await prisma.userPreference.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    // Si l'utilisateur n'a pas encore de préférences, retourner un objet vide
    if (!preferences) {
      return NextResponse.json({
        success: true,
        data: {
          musicGenres: [],
          artists: [],
          clothingStyles: [],
          favoriteColors: [],
          budget: null,
          season: null
        }
      });
    }

    return NextResponse.json({ success: true, data: preferences });
  } catch (error: any) {
    console.error('Erreur lors de la récupération des préférences:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// POST - Crée ou met à jour les préférences de l'utilisateur
export async function POST(request: Request) {
  const session = await getServerSession(getAuthOptions());
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { musicGenres, artists, clothingStyles, favoriteColors, budget, season } = body;

    // Vérifier si l'utilisateur a déjà des préférences
    const existingPreferences = await prisma.userPreference.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    let preferences;
    
    if (existingPreferences) {
      // Mise à jour des préférences existantes
      preferences = await prisma.userPreference.update({
        where: {
          userId: session.user.id,
        },
        data: {
          ...(musicGenres !== undefined && { musicGenres }),
          ...(artists !== undefined && { artists }),
          ...(clothingStyles !== undefined && { clothingStyles }),
          ...(favoriteColors !== undefined && { favoriteColors }),
          ...(budget !== undefined && { budget }),
          ...(season !== undefined && { season }),
          updatedAt: new Date(),
        },
      });
    } else {
      // Création de nouvelles préférences
      preferences = await prisma.userPreference.create({
        data: {
          userId: session.user.id,
          musicGenres: musicGenres || [],
          artists: artists || [],
          clothingStyles: clothingStyles || [],
          favoriteColors: favoriteColors || [],
          budget: budget || null,
          season: season || null,
        },
      });
    }

    return NextResponse.json({ success: true, data: preferences });
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour des préférences:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// DELETE - Réinitialise les préférences de l'utilisateur
export async function DELETE() {
  const session = await getServerSession(getAuthOptions());
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  try {
    await prisma.userPreference.delete({
      where: {
        userId: session.user.id,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Erreur lors de la suppression des préférences:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}
