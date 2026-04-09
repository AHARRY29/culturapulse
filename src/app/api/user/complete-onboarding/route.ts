import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      );
    }

    const data = await req.json();
    const { username, interests, musicGenres, fashionStyles, preferences } = data;

    // Mise à jour du profil utilisateur avec les données d'onboarding
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: username || session.user.name,
        onboardingCompleted: true,
        interests: JSON.stringify(interests || []),
        musicGenres: JSON.stringify(musicGenres || []),
        fashionStyles: JSON.stringify(fashionStyles || []),
        preferences: {
          upsert: {
            create: {
              musicGenres: JSON.stringify(musicGenres || []),
              artists: JSON.stringify([]),
              clothingStyles: JSON.stringify(fashionStyles || []),
              favoriteColors: JSON.stringify([]),
              budget: preferences?.budget || null,
              season: preferences?.season || null,
            },
            update: {
              musicGenres: JSON.stringify(musicGenres || []),
              artists: JSON.stringify([]),
              clothingStyles: JSON.stringify(fashionStyles || []),
              favoriteColors: JSON.stringify([]),
              budget: preferences?.budget || null,
              season: preferences?.season || null,
            }
          }
        }
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Onboarding complété avec succès'
    });

  } catch (error) {
    console.error('Erreur API complete onboarding:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
