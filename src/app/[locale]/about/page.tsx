import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';

interface AboutPageProps {
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return {
    title: 'À Propos | CulturaPulse',
    description: 'Découvrez CulturaPulse, la plateforme qui connecte les cultures du monde entier'
  };
}

export default async function AboutPage({ params: { locale } }: AboutPageProps) {
  const t = await getTranslations({ locale });

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            À Propos de{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              CulturaPulse
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto">
            Nous connectons les cultures du monde entier grâce à l'intelligence artificielle 
            et une communauté passionnée de découverte culturelle.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Notre Mission
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Briser les barrières culturelles et créer des ponts entre les communautés du monde entier
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Découverte
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Explorez les richesses culturelles de 195+ pays à travers la musique, 
                la mode, l'art et les traditions.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Connexion
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Rejoignez une communauté mondiale de passionnés de culture 
                et partagez vos découvertes.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Respect
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Célébrez la diversité culturelle dans le respect et 
                l'authenticité de chaque tradition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                195+
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                Pays Représentés
              </div>
            </div>
            
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                50+
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                Langues Supportées
              </div>
            </div>
            
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                1M+
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                Contenus Culturels
              </div>
            </div>
            
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                500K+
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                Utilisateurs Actifs
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
