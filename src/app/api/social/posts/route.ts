import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import prisma from '@/lib/prisma';
import { withErrorHandler, createApiError } from '@/lib/api-middleware';
import { PaginationParamsSchema, CreatePostSchema } from '@/lib/validations/schema';

// GET - Récupérer tous les posts (avec pagination)
export const GET = withErrorHandler(async (request: Request) => {
  const session = await getServerSession(getAuthOptions());
  const userId = session?.user?.id;
  
  // Valider et parser les paramètres de pagination
  const { searchParams } = new URL(request.url);
  const validatedParams = PaginationParamsSchema.parse({
    page: searchParams.get('page'),
    limit: searchParams.get('limit')
  });
  
  const { page, limit } = validatedParams;
  const skip = (page - 1) * limit;

  try {
    // Récupérer les posts paginés
    const posts = await prisma.feedPost.findMany({
      skip,
      take: limit,
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          },
          take: 3 // Limiter aux 3 commentaires les plus récents
        },
        likes: {
          where: userId ? { userId } : undefined,
          take: userId ? 1 : 0 // Juste pour vérifier si l'utilisateur a aimé ce post
        },
        _count: {
          select: {
            comments: true,
            likes: true
          }
        }
      }
    });

    // Formater les posts pour l'API
    const formattedPosts = posts.map(post => ({
      id: post.id,
      content: post.content,
      type: post.type,
      attachedData: post.attachedData,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      author: post.author,
      isLiked: post.likes.length > 0,
      likesCount: post._count.likes,
      commentsCount: post._count.comments,
      comments: post.comments.map(comment => ({
        id: comment.id,
        content: comment.content,
        createdAt: comment.createdAt,
        user: comment.user
      }))
    }));

    // Compter le nombre total de posts pour la pagination
    const totalCount = await prisma.feedPost.count();
    const totalPages = Math.ceil(totalCount / limit);

    return NextResponse.json({
      posts: formattedPosts,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: totalCount,
        hasMore: page < totalPages
      }
    });
  } catch (error: any) {
    console.error('Erreur lors de la récupération des posts:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
});

// POST - Créer un nouveau post
export const POST = withErrorHandler(async (request: Request) => {
  const session = await getServerSession(getAuthOptions());
  const userId = session?.user?.id;
  
  if (!userId) {
    throw createApiError('UNAUTHORIZED', 'Non authentifié');
  }
  
  // Récupérer et valider les données du post
  const body = await request.json();
  const validatedData = CreatePostSchema.parse(body);
  const { content, type, attachedDataId } = validatedData;
  
  let attachedData = null;
  
  // Gérer les données attachées en fonction du type
  if (attachedDataId) {
    if (type === 'Playlist') {
      const playlist = await prisma.playlistCache.findUnique({
        where: { id: attachedDataId }
      });
      attachedData = playlist ? JSON.stringify(playlist) : null;
    } else if (type === 'Look') {
      const look = await prisma.lookCache.findUnique({
        where: { id: attachedDataId }
      });
      attachedData = look ? JSON.stringify(look) : null;
    }
  }
  
  // Créer le post
  const newPost = await prisma.feedPost.create({
    data: {
      content,
      type: type || 'UGC', // User Generated Content par défaut
      attachedData,
      authorId: userId
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          image: true
        }
      }
    }
  });
  
  // Formater la réponse
  const formattedPost = {
    id: newPost.id,
    content: newPost.content,
    type: newPost.type,
    attachedData: newPost.attachedData,
    createdAt: newPost.createdAt,
    updatedAt: newPost.updatedAt,
    author: newPost.author,
    likesCount: 0,
    commentsCount: 0,
    isLiked: false,
    comments: []
  };
  
  return NextResponse.json({
    post: formattedPost
  }, { status: 201 });
});
