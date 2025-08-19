import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { getTranslations } from 'next-intl/server';
import { getAuthOptions } from '@/lib/auth-helper';
import SocialFeedClient from '@/components/social/SocialFeedClient';
import { Metadata } from 'next';

interface SocialPageProps {
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'navigation' });
  
  return {
    title: `${t('social')} | CulturaPulse`,
    description: 'Connectez-vous avec la communauté culturelle mondiale. Partagez, découvrez et interagissez avec des contenus culturels du monde entier.',
    openGraph: {
      title: 'Feed Social Culturel | CulturaPulse',
      description: 'Découvrez les dernières tendances culturelles partagées par la communauté mondiale',
      images: ['/og-social.jpg']
    }
  };
}

export default async function SocialPage({ params: { locale } }: SocialPageProps) {
  // Vérifier l'authentification
  const session = await getServerSession(getAuthOptions());
  
  if (!session) {
    redirect(`/${locale}/auth/login`);
  }

  const t = await getTranslations({ locale });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header du feed social */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {t('navigation.social')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Découvrez et partagez les cultures du monde avec la communauté CulturaPulse
          </p>
        </div>

        {/* Feed social */}
        <SocialFeedClient />
      </div>
    </div>
  );
}
