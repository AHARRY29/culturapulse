import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-helper';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import DashboardClient from '@/components/dashboard/DashboardClient';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Dashboard | Worldwide Cultural Heritage',
  robots: { index: false, follow: false },
};

interface Props {
  params: { locale: string };
}

export default async function DashboardPage({ params: { locale } }: Props) {
  const session = await getServerSession(authOptions as any) as any;

  if (!session?.user?.id) {
    redirect(`/${locale}/auth/login`);
  }

  // Fetch user stats from DB
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      image: true,
      bio: true,
      followersCount: true,
      followingCount: true,
      musicGenres: true,
      fashionStyles: true,
      _count: { select: { feedPosts: true } },
    },
  });

  const recentPosts = await prisma.feedPost.findMany({
    orderBy: { createdAt: 'desc' },
    take: 3,
    include: { author: { select: { name: true, image: true } } },
  }) as any[];

  const upcomingEvents = await prisma.event.findMany({
    where: { date: { gte: new Date() } },
    orderBy: { date: 'asc' },
    take: 3,
  });

  const musicGenres = user?.musicGenres ? JSON.parse(user.musicGenres) : ['hip-hop', 'jazz', 'afrobeats'];
  const fashionStyles = user?.fashionStyles ? JSON.parse(user.fashionStyles) : ['streetwear'];

  return (
    <DashboardClient
      locale={locale}
      userName={user?.name || session.user?.name || 'Utilisateur'}
      userImage={user?.image || session.user?.image || null}
      stats={{
        followers: user?.followersCount ?? 0,
        following: user?.followingCount ?? 0,
        posts: user?._count?.feedPosts ?? 0,
      }}
      musicGenres={musicGenres}
      fashionStyles={fashionStyles}
      recentPosts={recentPosts.map(p => ({
        id: p.id,
        content: p.content,
        type: p.type,
        likesCount: p.likesCount,
        commentsCount: p.commentsCount,
        createdAt: p.createdAt.toISOString(),
        author: { name: p.author?.name, image: p.author?.image },
      }))}
      upcomingEvents={upcomingEvents.map(e => ({
        id: e.id,
        title: e.title,
        date: (e.date as Date).toISOString(),
        location: e.location,
        category: e.category,
        price: e.price,
      }))}
    />
  );
}
