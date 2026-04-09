export const dynamic = 'force-dynamic';

import { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { authOptions } from '@/lib/auth';
import SystemStatus from '@/components/admin/SystemStatus';
import { 
  ChartBarIcon, 
  UsersIcon, 
  CogIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('admin');
  
  return {
    title: `${t('title')} - Worldwide Cultural Heritage`,
    description: t('description'),
    robots: { index: false, follow: false } // Empêcher l'indexation des pages admin
  };
}

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  const t = await getTranslations('admin');

  // Vérifier l'authentification et les permissions
  if (!session?.user) {
    redirect('/auth/signin');
  }

  // Pour le moment, seuls les utilisateurs avec l'email admin peuvent accéder
  // TODO: Implémenter un système de rôles plus robuste
  const adminEmails = [
    'admin@culturapulse.com',
    'demo@culturapulse.com' // Pour les tests
  ];

  if (!adminEmails.includes(session.user.email || '')) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3">
            <ShieldCheckIcon className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {t('title')}
              </h1>
              <p className="text-gray-600">
                {t('description')}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation rapide */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Analytics
                </h3>
                <p className="text-sm text-gray-500">
                  Métriques et statistiques
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UsersIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Utilisateurs
                </h3>
                <p className="text-sm text-gray-500">
                  Gestion des comptes
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CogIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Configuration
                </h3>
                <p className="text-sm text-gray-500">
                  Paramètres système
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ShieldCheckIcon className="h-8 w-8 text-red-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Sécurité
                </h3>
                <p className="text-sm text-gray-500">
                  Logs et monitoring
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Statut du système */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Statut du Système
          </h2>
          <SystemStatus />
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Utilisateurs actifs
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  1,234
                </p>
              </div>
              <div className="flex-shrink-0">
                <UsersIcon className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span className="text-green-600 font-medium">+12%</span>
                <span className="text-gray-500 ml-2">vs mois dernier</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Posts aujourd'hui
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  456
                </p>
              </div>
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span className="text-green-600 font-medium">+8%</span>
                <span className="text-gray-500 ml-2">vs hier</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Recommandations IA
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  2,891
                </p>
              </div>
              <div className="flex-shrink-0">
                <CogIcon className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span className="text-green-600 font-medium">+24%</span>
                <span className="text-gray-500 ml-2">vs semaine dernière</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Actions Rapides
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <h4 className="font-medium text-gray-900">Vider le cache</h4>
              <p className="text-sm text-gray-500">Redis + CDN</p>
            </button>

            <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <h4 className="font-medium text-gray-900">Backup DB</h4>
              <p className="text-sm text-gray-500">Sauvegarde manuelle</p>
            </button>

            <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <h4 className="font-medium text-gray-900">Logs système</h4>
              <p className="text-sm text-gray-500">Dernières 24h</p>
            </button>

            <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <h4 className="font-medium text-gray-900">Mode maintenance</h4>
              <p className="text-sm text-gray-500">Activer/Désactiver</p>
            </button>
          </div>
        </div>

        {/* Footer admin */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            Interface d'administration Worldwide Cultural Heritage v2.0.0
          </p>
          <p className="mt-1">
            Connecté en tant que {session.user.name} ({session.user.email})
          </p>
        </div>
      </div>
    </div>
  );
}
