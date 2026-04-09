import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import prisma from '@/lib/prisma';
import { emitToFeed } from '@/lib/socket-server';

// POST - Ajouter un like à un post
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

    // Vérifier si l'utilisateur a déjà liké le post
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: session.user.id,
          postId: id
        }
      }
    });

    if (existingLike) {
      return NextResponse.json(
        { error: 'Vous avez déjà liké ce post' },
        { status: 400 }
      );
    }

    // Créer le like
    await prisma.like.create({
      data: {
        userId: session.user.id,
        postId: id
      }
    });

    // Récupérer le nombre actuel de likes
    const likeCount = await prisma.like.count({
      where: {
        postId: id
      }
    });

    emitToFeed('post_liked', { postId: id, userId: session.user.id, likeCount, liked: true });
    return NextResponse.json({
      success: true,
      data: {
        likeCount
      }
    });
  } catch (error: any) {
    console.error('Erreur lors du like:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// DELETE - Supprimer un like d'un post
export async function DELETE(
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
    // Vérifier si le like existe
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: session.user.id,
          postId: id
        }
      }
    });

    if (!existingLike) {
      return NextResponse.json(
        { error: 'Like non trouvé' },
        { status: 404 }
      );
    }

    // Supprimer le like
    await prisma.like.delete({
      where: {
        userId_postId: {
          userId: session.user.id,
          postId: id
        }
      }
    });

    // Récupérer le nombre actuel de likes
    const likeCount = await prisma.like.count({
      where: {
        postId: id
      }
    });

    emitToFeed('post_liked', { postId: id, userId: session.user.id, likeCount, liked: false });
    return NextResponse.json({
      success: true,
      data: {
        likeCount
      }
    });
  } catch (error: any) {
    console.error('Erreur lors du unlike:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// GET - Récupérer les likes d'un post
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

    // Récupérer tous les likes avec les informations utilisateur
    const likes = await prisma.like.findMany({
      where: {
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
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Vérifier si l'utilisateur actuel a liké ce post
    const currentUserId = session?.user?.id;
    const userLike = currentUserId ? likes.find(like => like.userId === currentUserId) : undefined;

    return NextResponse.json({
      success: true,
      data: {
        likes,
        likeCount: likes.length,
        isLiked: !!userLike
      }
    });
  } catch (error: any) {
    console.error('Erreur lors de la récupération des likes:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}
