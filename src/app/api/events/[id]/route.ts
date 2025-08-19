import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';

/**
 * Récupérer les détails d'un événement
 * GET /api/events/[id]
 */
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = params;
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID de l\'événement manquant' },
        { status: 400 }
      );
    }
    
    // Récupérer l'événement avec le nombre de personnes qui l'ont sauvegardé
    const event = await prisma.Event.findUnique({
      where: { id },
      include: {
        _count: {
          select: { savedBy: true }
        },
        savedBy: session?.user?.id
          ? {
              where: { userId: session.user.id },
              select: { userId: true }
            }
          : undefined
      }
    });
    
    if (!event) {
      return NextResponse.json(
        { success: false, error: 'Événement non trouvé' },
        { status: 404 }
      );
    }
    
    // Transformez les données pour inclure isSaved et le nombre de sauvegardes
    const transformedEvent = {
      ...event,
      isSaved: event.savedBy && event.savedBy.length > 0,
      savedCount: event._count.savedBy,
      savedBy: undefined,
      _count: undefined
    };
    
    return NextResponse.json({
      success: true,
      data: transformedEvent
    });
    
  } catch (error) {
    console.error('Error fetching event:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de la récupération de l\'événement' },
      { status: 500 }
    );
  }
}
