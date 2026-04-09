import React from 'react';
import { getServerSession } from 'next-auth';
import type { Session } from 'next-auth';
import Link from 'next/link';
import { authOptions } from '@/lib/auth';
import SocialFeedClient from '@/components/social/SocialFeedClient';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Feed Social | Worldwide Cultural Heritage',
    description: 'Découvrez les créations culturelles partagées par la communauté mondiale Worldwide Cultural Heritage.',
  };
}

export default async function SocialPage({ params: { locale } }: { params: { locale: string } }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const session = await getServerSession(authOptions as any) as Session | null;

  return (
    <div className="min-h-screen bg-charbon">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-pur">
            Feed{' '}
            <span className="bg-gradient-to-r from-neon to-teal-400 bg-clip-text text-transparent">
              Social
            </span>
          </h1>
          <p className="text-pur/50 mt-2">
            Découvrez et partagez les cultures du monde avec la communauté Worldwide Cultural Heritage
          </p>
        </div>

        {/* Bannière login si non connecté */}
        {!session && (
          <div className="mb-6 p-4 bg-gradient-to-r from-neon/10 via-teal-500/5 to-purple-500/10 border border-neon/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-pur font-semibold">Rejoins la communauté Worldwide Cultural Heritage</p>
              <p className="text-pur/50 text-sm mt-0.5">
                Connecte-toi pour liker, commenter et partager tes créations culturelles
              </p>
            </div>
            <Link
              href={`/${locale}/auth/login`}
              className="flex-shrink-0 bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-neon/20 transition-all whitespace-nowrap"
            >
              Se connecter gratuitement →
            </Link>
          </div>
        )}

        {/* Feed */}
        <SocialFeedClient />
      </div>
    </div>
  );
}
