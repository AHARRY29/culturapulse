import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import prisma from '@/lib/prisma';

// GET - Récupérer les commentaires d'un post
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(getAuthOptions());
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  const { id } = params;
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const skip = (page - 1) * limit;

  try {
    // Vérifier si le post existe
    const post = await prisma.feedPost.findUnique({
      where: {
        id
      }
    });

    if (!post) {
      return NextResponse.json(
        { error: 'Post non trouvé' },
        { status: 404 }
      );
    }

    // Récupérer les commentaires avec les informations utilisateur
    const comments = await prisma.comment.findMany({
      where: {
        postId: id
      },
      skip,
      take: limit,
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          }
        }
      }
    });

    // Compter le nombre total de commentaires pour la pagination
    const totalComments = await prisma.comment.count({
      where: {
        postId: id
      }
    });

    const totalPages = Math.ceil(totalComments / limit);

    return NextResponse.json({
      success: true,
      data: comments,
      pagination: {
        page,
        limit,
        totalComments,
        totalPages
      }
    });
  } catch (error: any) {
    console.error('Erreur lors de la récupération des commentaires:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// POST - Ajouter un commentaire à un post
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(getAuthOptions());
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  const { id } = params;

  try {
    const body = await request.json();
    const { content } = body;

    // Valider le contenu
    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Le contenu du commentaire est requis' },
        { status: 400 }
      );
    }

    // Vérifier si le post existe
    const post = await prisma.feedPost.findUnique({
      where: {
        id
      }
    });

    if (!post) {
      return NextResponse.json(
        { error: 'Post non trouvé' },
        { status: 404 }
      );
    }

    // Créer le commentaire
    const comment = await prisma.comment.create({
      data: {
        content,
        userId: session.user.id,
        postId: id
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          }
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: comment
    });
  } catch (error: any) {
    console.error('Erreur lors de la création du commentaire:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// DELETE - Supprimer un commentaire spécifique
export async function DELETE(
  request: Request,
  { params }: { params: { id: string; commentId: string } }
) {
  const session = await getServerSession(getAuthOptions());
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const commentId = searchParams.get('commentId');

  if (!commentId) {
    return NextResponse.json(
      { error: 'ID de commentaire requis' },
      { status: 400 }
    );
  }

  try {
    // Récupérer le commentaire pour vérifier les permissions
    const comment = await prisma.comment.findUnique({
      where: {
        id: commentId
      }
    });

    if (!comment) {
      return NextResponse.json(
        { error: 'Commentaire non trouvé' },
        { status: 404 }
      );
    }

    // Vérifier si l'utilisateur est l'auteur du commentaire
    if (comment.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Non autorisé à supprimer ce commentaire' },
        { status: 403 }
      );
    }

    // Supprimer le commentaire
    await prisma.comment.delete({
      where: {
        id: commentId
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Commentaire supprimé avec succès'
    });
  } catch (error: any) {
    console.error('Erreur lors de la suppression du commentaire:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}
