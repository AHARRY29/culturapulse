import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import type { Session } from 'next-auth';
import { Prisma } from '@prisma/client';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// ── GET /api/events ───────────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const query = searchParams.get('query')?.trim();
    const featured = searchParams.get('featured') === 'true';
    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
    const limit = Math.min(50, parseInt(searchParams.get('limit') ?? '12', 10));

    const where: Prisma.EventWhereInput = {
      // Uniquement les événements futurs
      date: { gte: new Date() },
    };

    if (category && category !== 'all') {
      where.category = category;
    }

    if (featured) {
      where.isFeatured = true;
    }

    if (query) {
      // SQLite ne supporte pas mode: 'insensitive' — contains est case-insensitive par défaut sur SQLite
      where.OR = [
        { title: { contains: query } },
        { description: { contains: query } },
        { location: { contains: query } },
      ];
    }

    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        orderBy: [{ isFeatured: 'desc' }, { date: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          title: true,
          description: true,
          date: true,
          location: true,
          imageUrl: true,
          category: true,
          attendees: true,
          price: true,
          isFeatured: true,
          tags: true,
          _count: { select: { savedBy: true } },
        },
      }),
      prisma.event.count({ where }),
    ]);

    return NextResponse.json(
      {
        events,
        total,
        page,
        hasMore: page * limit < total,
        success: true,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=300' },
      }
    );
  } catch (error) {
    console.error('[GET /api/events]', error);
    return NextResponse.json({ error: 'Erreur serveur', success: false }, { status: 500 });
  }
}

// ── POST /api/events ──────────────────────────────────────────────────────────
const createEventSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10).max(2000),
  date: z.string().datetime(),
  location: z.string().min(2).max(200),
  imageUrl: z.string().url().optional(),
  category: z.enum(['music', 'fashion', 'both', 'art', 'other']),
  price: z.number().min(0).default(0),
  tags: z.array(z.string()).max(10).optional(),
  isFeatured: z.boolean().default(false),
});

export async function POST(request: NextRequest) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const session = await getServerSession(authOptions as any) as Session | null;
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createEventSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Données invalides', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const event = await prisma.event.create({
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: {
        ...parsed.data,
        date: new Date(parsed.data.date),
        tags: JSON.stringify(parsed.data.tags ?? []),
        imageUrl: parsed.data.imageUrl ?? '',
      } as any,
    });

    return NextResponse.json({ event, success: true }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/events]', error);
    return NextResponse.json({ error: 'Erreur serveur', success: false }, { status: 500 });
  }
}
