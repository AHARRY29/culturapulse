import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { MapPinIcon, CalendarIcon, UsersIcon } from '@heroicons/react/24/outline';

interface EventsPageProps {
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return {
    title: 'Événements Culturels | CulturaPulse',
    description: 'Découvrez les événements culturels près de chez vous et dans le monde entier'
  };
}

export default async function EventsPage({ params: { locale } }: EventsPageProps) {
  const t = await getTranslations({ locale });

  const upcomingEvents = [
    {
      id: '1',
      title: 'Festival de Musique Africaine',
      description: 'Découvrez les rythmes traditionnels et contemporains d\'Afrique',
      date: '2024-03-15',
      time: '19:00',
      location: 'Paris, France',
      category: 'Musique',
      attendees: 250
    },
    {
      id: '2', 
      title: 'Exposition d\'Art Contemporain Asiatique',
      description: 'Une exploration de l\'art moderne en Asie',
      date: '2024-03-20',
      time: '14:00',
      location: 'Lyon, France',
      category: 'Art',
      attendees: 150
    },
    {
      id: '3',
      title: 'Défilé de Mode Traditionnelle Latino',
      description: 'Les plus belles créations inspirées des traditions latino-américaines',
      date: '2024-03-25',
      time: '18:30',
      location: 'Marseille, France', 
      category: 'Mode',
      attendees: 180
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Événements{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Culturels
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto">
            Découvrez et participez aux événements culturels près de chez vous 
            et dans le monde entier. Musique, art, mode, traditions...
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Événements à Venir
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Ne manquez pas les prochains événements culturels de votre région
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Event Header */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
                  <div className="text-sm font-medium opacity-90 mb-2">
                    {event.category}
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    {event.title}
                  </h3>
                </div>

                {/* Event Details */}
                <div className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      {new Date(event.date).toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })} à {event.time}
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <MapPinIcon className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <UsersIcon className="h-4 w-4 mr-2" />
                      {event.attendees} participants attendus
                    </div>
                  </div>
                  
                  <button className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
                    Participer à l'événement
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Organisez Votre Événement Culturel
          </h2>
          
          <p className="text-xl text-purple-100 mb-8">
            Partagez votre passion culturelle avec la communauté CulturaPulse 
            en organisant vos propres événements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-purple-600 bg-white rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl">
              Créer un Événement
            </button>
            
            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-200">
              Voir Tous les Événements
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
