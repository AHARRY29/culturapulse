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

    // Marquer l'onboarding comme complété sans données
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        onboardingCompleted: true
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Onboarding passé'
    });

  } catch (error) {
    console.error('Erreur API skip onboarding:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
