import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';

/**
 * Sauvegarder/désauvegarder un événement pour l'utilisateur connecté
 * POST /api/events/save
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    // Vérifier si l'utilisateur est connecté
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Vous devez être connecté pour effectuer cette action' },
        { status: 401 }
      );
    }
    
    // Récupérer l'ID de l'événement depuis la requête
    const { eventId } = await req.json();
    
    if (!eventId) {
      return NextResponse.json(
        { success: false, error: 'ID de l\'événement manquant' },
        { status: 400 }
      );
    }
    
    // Vérifier si l'événement existe
    const eventExists = await prisma.Event.findUnique({
      where: { id: eventId }
    });
    
    if (!eventExists) {
      return NextResponse.json(
        { success: false, error: 'Événement non trouvé' },
        { status: 404 }
      );
    }
    
    // Vérifier si l'utilisateur a déjà sauvegardé cet événement
    const existingSave = await prisma.SavedEvent.findFirst({
      where: {
        userId: session.user.id,
        eventId
      }
    });
    
    // Si l'événement est déjà sauvegardé, le supprimer
    if (existingSave) {
      await prisma.SavedEvent.delete({
        where: { id: existingSave.id }
      });
      
      return NextResponse.json({
        success: true,
        isSaved: false,
        message: 'Événement retiré des favoris'
      });
    }
    
    // Sinon, sauvegarder l'événement pour l'utilisateur
    await prisma.SavedEvent.create({
      data: {
        userId: session.user.id,
        eventId
      }
    });
    
    return NextResponse.json({
      success: true,
      isSaved: true,
      message: 'Événement ajouté aux favoris'
    });
    
  } catch (error) {
    console.error('Error saving event:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de la sauvegarde de l\'événement' },
      { status: 500 }
    );
  }
}
