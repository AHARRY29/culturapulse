import Link from 'next/link';
import { Music, Shirt, Users, Zap, ArrowLeft } from 'lucide-react';
import { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import DashboardClient from '@/components/dashboard/DashboardClient';

interface DashboardPageProps {
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'navigation' });
  
  return {
    title: `${t('dashboard')} | CulturaPulse`,
    description: 'Votre tableau de bord personnel CulturaPulse avec recommandations culturelles personnalisées.',
    robots: {
      index: false, // Dashboard privé
      follow: false
    }
  };
}

export default async function DashboardPage({ params: { locale } }: DashboardPageProps) {
  // Vérifier l'authentification
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect(`/${locale}/auth/login`);
  }

  const t = await getTranslations({ locale });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header du dashboard */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {t('navigation.dashboard')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Bienvenue, {session.user?.name || 'Utilisateur'} ! Découvrez vos recommandations culturelles personnalisées.
          </p>
        </div>

        {/* Contenu du dashboard */}
        <DashboardClient />
      </div>
    </div>
  );
}
