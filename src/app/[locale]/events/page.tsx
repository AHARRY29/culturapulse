import type { Metadata } from 'next';
import prisma from '@/lib/prisma';
import EventsClient from './EventsClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Événements Culturels | Worldwide Cultural Heritage',
    description: 'Découvrez les événements culturels les plus inspirants — musique, mode, art, traditions.',
  };
}

export default async function EventsPage({ params: { locale } }: { params: { locale: string } }) {
  const events = await prisma.event.findMany({
    orderBy: [{ isFeatured: 'desc' }, { date: 'asc' }],
    take: 24,
  });

  const serialized = events.map(e => ({
    ...e,
    date: (e.date as Date).toISOString(),
  }));

  return <EventsClient events={serialized} locale={locale} />;
}
