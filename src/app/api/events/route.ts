import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/auth';

type Event = {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  imageUrl: string;
  category: string;
  attendees: number;
  price: number;
  isFeatured: boolean;
  tags: string[];
  savedBy?: any[];
  isSaved?: boolean;
};

/**
 * Récupérer la liste des événements
 * GET /api/events
 */
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const url = new URL(req.url);
    const category = url.searchParams.get('category');
    const query = url.searchParams.get('query');
    const limit = url.searchParams.get('limit') || '20';
    const page = url.searchParams.get('page') || '1';
    
    const parsedLimit = parseInt(limit);
    const parsedPage = parseInt(page);
    const skip = (parsedPage - 1) * parsedLimit;
    
    // Construire la requête de base
    const whereClause: any = {};
    
    // Filtrer par catégorie si spécifiée
    if (category && category !== 'all') {
      whereClause.category = category;
    }
    
    // Filtrer par recherche si spécifiée
    if (query) {
      whereClause.OR = [
        {
          title: {
            contains: query,
            mode: 'insensitive'
          }
        },
        {
          description: {
            contains: query,
            mode: 'insensitive'
          }
        },
        {
          location: {
            contains: query,
            mode: 'insensitive'
          }
        },
        {
          tags: {
            has: query.toLowerCase()
          }
        }
      ];
    }
    
    // Récupérer les événements avec pagination
    const events = await prisma.event.findMany({
      where: whereClause,
      orderBy: [
        { isFeatured: 'desc' },
        { date: 'asc' }
      ],
      skip,
      take: parsedLimit,
      include: {
        savedBy: {
          where: session?.user?.id ? { id: session.user.id } : undefined,
          select: { id: true }
        }
      }
    });
    
    // Transformer les événements pour ajouter isSaved
    const transformedEvents = events.map((event: any) => ({
      ...event,
      isSaved: event.savedBy && event.savedBy.length > 0,
      savedBy: undefined // Supprimer la relation directe
    }));
    
    // Compter le nombre total d'événements
    const totalEvents = await prisma.event.count({
      where: whereClause
    });
    
    return NextResponse.json({
      success: true,
      data: transformedEvents,
      pagination: {
        total: totalEvents,
        page: parsedPage,
        limit: parsedLimit,
        pages: Math.ceil(totalEvents / parsedLimit)
      }
    });
    
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de la récupération des événements' },
      { status: 500 }
    );
  }
}
