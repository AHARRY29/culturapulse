import React from 'react';
import { Metadata } from 'next';
import EventDetailClient from '@/components/events/EventDetailClient';

export const metadata: Metadata = {
  title: 'Détails de l\'événement | UrbanPulse',
  description: 'Découvrez les détails de cet événement exclusif sur UrbanPulse.',
};

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  
  return (
    <main className="min-h-screen">
      <EventDetailClient eventId={id} />
    </main>
  );
}
