import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import CulturalDiscovery from '@/components/features/CulturalDiscovery';
import { GlobeAltIcon, SparklesIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { TrendingUp } from 'lucide-react';

interface DiscoverPageProps {
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return {
    title: 'Découvrir les Cultures | CulturaPulse',
    description: 'Explorez les cultures du monde entier. Découvrez la musique, la mode, l\'art et les traditions de plus de 195 pays.',
    openGraph: {
      title: 'Découverte Culturelle Mondiale | CulturaPulse',
      description: 'Partez à la découverte des richesses culturelles mondiales',
      images: ['/og-discover.jpg']
    },
    keywords: ['découverte', 'culture', 'mondial', 'musique', 'art', 'mode', 'traditions']
  };
}

export default async function DiscoverPage({ params: { locale } }: DiscoverPageProps) {
  const t = await getTranslations({ locale });

  const discoveryStats = [
    {
      icon: GlobeAltIcon,
      value: '195+',
      label: 'Pays Explorables',
      description: 'Cultures de tous les continents'
    },
    {
      icon: SparklesIcon,
      value: '1M+',
      label: 'Contenus Culturels',
      description: 'Musique, art, mode, traditions'
    },
    {
      icon: TrendingUp,
      value: '50K+',
      label: 'Nouveautés/Mois',
      description: 'Contenu frais régulièrement'
    },
    {
      icon: MapPinIcon,
      value: '500+',
      label: 'Villes Représentées',
      description: 'Cultures urbaines mondiales'
    }
  ];

  const culturalCategories = [
    {
      title: 'Musique Mondiale',
      description: 'Des rythmes africains aux mélodies asiatiques',
      image: '/categories/music-world.jpg',
      count: '250K+ titres',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Mode & Style',
      description: 'Tendances et traditions vestimentaires',
      image: '/categories/fashion-global.jpg',
      count: '180K+ looks',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Art & Créativité',
      description: 'Expressions artistiques contemporaines',
      image: '/categories/art-contemporary.jpg',
      count: '320K+ œuvres',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Traditions & Festivals',
      description: 'Célébrations et coutumes ancestrales',
      image: '/categories/traditions-festivals.jpg',
      count: '95K+ événements',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="absolute inset-0 bg-[url('/patterns/world-map.svg')] bg-center bg-no-repeat opacity-10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Découvrez les{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Cultures
            </span>{' '}
            du Monde
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto">
            Explorez la richesse culturelle de 195+ pays. Musique, mode, art, traditions - 
            tout est à portée de clic avec nos recommandations IA personnalisées.
          </p>

          {/* Stats rapides */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {discoveryStats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center">
                <stat.icon className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-gray-200 mb-1">{stat.label}</div>
                <div className="text-xs text-gray-300">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catégories Culturelles */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Explorez par Catégorie
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Plongez dans les différentes facettes de la culture mondiale
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {culturalCategories.map((category, index) => (
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Image de fond */}
                <div className="relative h-48 bg-gray-200 dark:bg-gray-700">
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80`}></div>
                  <div className="absolute inset-0 bg-black/20"></div>
                  
                  {/* Contenu superposé */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <div className="text-sm font-medium opacity-90 mb-1">
                      {category.count}
                    </div>
                    <h3 className="text-lg font-bold mb-2">
                      {category.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <div className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {category.description}
                  </p>
                  
                  <button className="mt-4 text-purple-600 dark:text-purple-400 font-medium text-sm hover:underline group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                    Explorer →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section de Découverte Interactive */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Découverte Personnalisée
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Notre IA analyse vos préférences pour vous proposer des contenus culturels 
              qui correspondent parfaitement à vos goûts et votre curiosité.
            </p>
          </div>

          {/* Composant de découverte culturelle */}
          <CulturalDiscovery />
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Prêt pour Votre Voyage Culturel ?
          </h2>
          
          <p className="text-xl text-purple-100 mb-8">
            Créez votre compte pour accéder à des recommandations ultra-personnalisées 
            et rejoindre la communauté culturelle mondiale.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-purple-600 bg-white rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl">
              Commencer l'Exploration
            </button>
            
            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-200">
              En Savoir Plus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
