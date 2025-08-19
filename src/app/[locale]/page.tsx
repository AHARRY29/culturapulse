import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightIcon, GlobeAltIcon, HeartIcon, SparklesIcon, UsersIcon } from '@heroicons/react/24/outline';
import CulturalDiscovery from '@/components/features/CulturalDiscovery';
import LanguageSelector from '@/components/ui/LanguageSelector';

interface HomePageProps {
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'metadata' });
  
  return {
    title: 'CulturaPulse - Réseau Social Culturel Mondial',
    description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier. Explorez la musique, la mode, l\'art et les traditions de toutes les cultures.',
    openGraph: {
      title: 'CulturaPulse - Connectez les Cultures du Monde',
      description: 'Rejoignez la plus grande communauté culturelle mondiale',
      images: ['/og-home.jpg']
    }
  };
}

export default async function HomePage({ params: { locale } }: HomePageProps) {
  const t = await getTranslations({ locale });

  const features = [
    {
      icon: GlobeAltIcon,
      title: 'Découverte Mondiale',
      description: 'Explorez les cultures de plus de 195 pays à travers la musique, la mode, l\'art et les traditions.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: SparklesIcon,
      title: 'IA Personnalisée',
      description: 'Recommandations ultra-personnalisées basées sur vos goûts culturels et votre localisation.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: UsersIcon,
      title: 'Communauté Globale',
      description: 'Connectez-vous avec des passionnés de culture du monde entier et partagez vos découvertes.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: HeartIcon,
      title: 'Respect Culturel',
      description: 'Plateforme respectueuse qui célèbre la diversité et promeut l\'échange culturel authentique.',
      color: 'from-red-500 to-rose-500'
    }
  ];

  const stats = [
    { value: '195+', label: 'Pays Représentés' },
    { value: '50+', label: 'Langues Supportées' },
    { value: '1M+', label: 'Contenus Culturels' },
    { value: '500K+', label: 'Utilisateurs Actifs' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('/patterns/cultural-pattern.svg')] bg-repeat opacity-30"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contenu principal */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Connectez les{' '}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Cultures
                </span>{' '}
                du Monde
              </h1>
              
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Découvrez, partagez et explorez la richesse culturelle mondiale. 
                Musique, mode, art, traditions - tout en un seul endroit.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Link
                  href={`/${locale}/auth/register`}
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Commencer Gratuitement
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
                
                <Link
                  href={`/${locale}/discover`}
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-purple-600 bg-white rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Explorer les Cultures
                </Link>
              </div>

              {/* Sélecteur de langue proéminent */}
              <div className="flex items-center justify-center lg:justify-start space-x-4">
                <span className="text-gray-300 text-sm">Disponible en :</span>
                <LanguageSelector variant="inline" showFlag={true} className="max-w-md" />
              </div>
            </div>

            {/* Visuel Hero */}
            <div className="relative">
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/hero-cultural-mosaic.jpg"
                  alt="Mosaïque culturelle mondiale"
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Overlay avec stats flottantes */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent">
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="grid grid-cols-2 gap-4">
                      {stats.slice(0, 2).map((stat, index) => (
                        <div key={index} className="bg-white/20 backdrop-blur-md rounded-lg p-4 text-center">
                          <div className="text-2xl font-bold text-white">{stat.value}</div>
                          <div className="text-sm text-gray-200">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Pourquoi CulturaPulse ?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Une plateforme révolutionnaire qui utilise l'IA pour connecter les cultures 
              et créer des ponts entre les communautés du monde entier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Discovery Preview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Découvrez les Cultures du Monde
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Explorez une sélection de contenus culturels personnalisés pour vous
            </p>
          </div>

          {/* Aperçu de la découverte culturelle */}
          <div className="max-w-6xl mx-auto">
            <CulturalDiscovery />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Prêt à Explorer les Cultures du Monde ?
          </h2>
          
          <p className="text-xl text-purple-100 mb-8">
            Rejoignez des millions d'utilisateurs qui découvrent, partagent et célèbrent 
            la diversité culturelle mondiale sur CulturaPulse.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/auth/register`}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-purple-600 bg-white rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Créer un Compte Gratuit
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            
            <Link
              href={`/${locale}/auth/login`}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-200"
            >
              Se Connecter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
