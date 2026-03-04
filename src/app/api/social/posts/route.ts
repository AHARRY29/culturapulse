import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import type { Session } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';
import { emitToFeed } from '@/lib/socket-server';

const PAGE_SIZE = 10;

// ── GET /api/social/posts ─────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
    const limit = Math.min(50, parseInt(searchParams.get('limit') ?? String(PAGE_SIZE), 10));
    const type = searchParams.get('type'); // Playlist | Look | UGC

    const skip = (page - 1) * limit;

    const where = type ? { type } : {};

    const [posts, total] = await Promise.all([
      prisma.feedPost.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              image: true,
              location: true,
              subscriptionTier: true,
            },
          },
          likes: { select: { userId: true } },
          _count: { select: { comments: true, likes: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.feedPost.count({ where }),
    ]);

    return NextResponse.json(
      {
        posts,
        total,
        page,
        pageSize: limit,
        hasMore: skip + posts.length < total,
        success: true,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 's-maxage=30, stale-while-revalidate=60' },
      }
    );
  } catch (error) {
    console.error('[GET /api/social/posts]', error);
    return NextResponse.json({ error: 'Erreur serveur', success: false }, { status: 500 });
  }
}

// ── POST /api/social/posts ────────────────────────────────────────────────────
const createPostSchema = z.object({
  content: z.string().min(1).max(2000),
  type: z.enum(['Playlist', 'Look', 'UGC']).default('UGC'),
  attachedData: z.record(z.unknown()).optional(),
  tags: z.array(z.string().max(50)).max(10).optional(),
});

export async function POST(request: NextRequest) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const session = await getServerSession(authOptions as any) as Session | null;
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createPostSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Données invalides', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { content, type, attachedData } = parsed.data;

    const post = await prisma.feedPost.create({
      data: {
        content,
        type,
        attachedData: attachedData ? JSON.stringify(attachedData) : null,
        authorId: session.user.id,
      },
      include: {
        author: {
          select: { id: true, name: true, image: true },
        },
        _count: { select: { comments: true, likes: true } },
      },
    });

    emitToFeed('new_post', post);
    return NextResponse.json({ post, success: true }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/social/posts]', error);
    return NextResponse.json({ error: 'Erreur serveur', success: false }, { status: 500 });
  }
}
