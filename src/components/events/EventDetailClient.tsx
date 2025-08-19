'use client';

import React from 'react';
const { useState, useEffect } = React;
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Calendar, MapPin, Users, Clock, Share2, Heart, Tag, ArrowLeft, Star, Ticket, CalendarCheck, AlertTriangle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

// Interface pour l'événement
type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string;
  category: 'music' | 'fashion' | 'both';
  attendees: number;
  price: number;
  isFeatured: boolean;
  tags: string[];
  isSaved?: boolean;
  savedCount?: number;
  createdAt?: string;
};

type RelatedEvent = {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
  category: string;
};

export default function EventDetailClient({ eventId }: { eventId: string }) {
  const router = useRouter();
  const { data: session } = useSession();
  const [event, setEvent] = useState<Event | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [relatedEvents, setRelatedEvents] = useState<RelatedEvent[]>([]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registrationError, setRegistrationError] = useState<string | null>(null);

  // Récupérer les détails de l'événement
  useEffect(() => {
    const fetchEventDetails = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/events/${eventId}`);
        const data = await response.json();

        if (data.success) {
          setEvent(data.data);
          
          // Récupérer les événements reliés (même catégorie ou tags)
          const relatedResponse = await fetch(`/api/events?category=${data.data.category}&limit=3`);
          const relatedData = await relatedResponse.json();
          
          if (relatedData.success) {
            // Filtrer pour ne pas inclure l'événement actuel
            const filteredEvents = relatedData.data
              .filter((event: RelatedEvent) => event.id !== eventId)
              .slice(0, 2);
            setRelatedEvents(filteredEvents);
          }
        } else {
          setError('Impossible de charger les détails de l\'événement');
        }
      } catch (err) {
        setError('Une erreur est survenue lors du chargement des détails');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEventDetails();
  }, [eventId]);

  // Gérer la sauvegarde de l'événement
  const toggleSaveEvent = async () => {
    if (!session) {
      router.push('/login?callbackUrl=' + encodeURIComponent(`/events/${eventId}`));
      return;
    }

    try {
      const response = await fetch('/api/events/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId })
      });
      
      const data = await response.json();
      
      if (data.success && event) {
        setEvent({
          ...event,
          isSaved: data.isSaved,
          savedCount: (event.savedCount || 0) + (data.isSaved ? 1 : -1)
        });
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  // Gérer l'inscription à l'événement
  const handleEventRegistration = async () => {
    if (!session) {
      router.push('/login?callbackUrl=' + encodeURIComponent(`/events/${eventId}`));
      return;
    }

    setIsRegistering(true);
    setRegistrationError(null);

    // Simuler une API d'inscription
    try {
      // En production, nous ferions un appel API réel ici
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setRegistrationSuccess(true);
    } catch (error) {
      setRegistrationError('Une erreur est survenue lors de l\'inscription');
    } finally {
      setIsRegistering(false);
    }
  };

  // Format de la date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const shareEvent = () => {
    if (navigator.share) {
      navigator.share({
        title: event?.title,
        text: event?.description,
        url: window.location.href,
      }).catch(err => console.error('Erreur lors du partage:', err));
    } else {
      // Copier le lien dans le presse-papiers si Web Share API n'est pas disponible
      navigator.clipboard.writeText(window.location.href);
      alert('Lien copié dans le presse-papiers !');
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-10">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-800 w-3/4 rounded mb-6"></div>
          <div className="h-80 bg-gray-800 rounded-xl mb-6"></div>
          <div className="h-6 bg-gray-800 w-1/2 rounded mb-4"></div>
          <div className="h-6 bg-gray-800 w-1/4 rounded mb-4"></div>
          <div className="h-24 bg-gray-800 rounded mb-6"></div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-10">
        <div className="bg-gray-900 p-8 rounded-xl text-center">
          <AlertTriangle className="w-16 h-16 mx-auto text-amber-500 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Événement non trouvé</h2>
          <p className="text-gray-400 mb-6">
            L'événement que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <Link
            href="/events"
            className="inline-flex items-center text-neon hover:underline"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retourner à la liste des événements
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      {/* Bouton de retour */}
      <Link
        href="/events"
        className="inline-flex items-center text-gray-400 hover:text-neon mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Retour aux événements
      </Link>
      
      {/* En-tête de l'événement */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden border border-gray-800">
        {/* Image de l'événement */}
        <div className="relative h-80 md:h-96">
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
          
          {/* Badge de catégorie */}
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              event.category === 'music' ? 'bg-purple-600 text-white' :
              event.category === 'fashion' ? 'bg-pink-600 text-white' :
              'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
            }`}>
              {event.category === 'music' ? 'Musique' : 
              event.category === 'fashion' ? 'Mode' : 
              'Mode & Musique'}
            </span>
          </div>
          
          {/* Actions flottantes */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <button
              onClick={shareEvent}
              className="bg-gray-800 bg-opacity-50 hover:bg-opacity-70 p-2 rounded-full transition-all"
              aria-label="Partager"
            >
              <Share2 className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={toggleSaveEvent}
              className={`p-2 rounded-full transition-all ${
                event.isSaved 
                ? 'bg-pink-600 text-white' 
                : 'bg-gray-800 bg-opacity-50 hover:bg-opacity-70 text-white'
              }`}
              aria-label={event.isSaved ? "Retiré des favoris" : "Ajouter aux favoris"}
            >
              <Heart className={`w-5 h-5 ${event.isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          {/* Badge mis en avant */}
          {event.isFeatured && (
            <div className="absolute bottom-4 left-4 flex items-center bg-amber-500 px-3 py-1 rounded-full">
              <Star className="w-4 h-4 mr-1 text-gray-900" />
              <span className="text-xs font-medium text-gray-900">Événement mis en avant</span>
            </div>
          )}
        </div>
        
        {/* Corps de l'événement */}
        <div className="p-6 md:p-8">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-4">{event.title}</h1>
          
          {/* Informations principales */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <Calendar className="w-5 h-5 mr-3 text-neon" />
                <span>{formatDate(event.date)}</span>
              </div>
              
              <div className="flex items-center text-gray-300">
                <Clock className="w-5 h-5 mr-3 text-neon" />
                <span>{formatTime(event.date)}</span>
              </div>
              
              <div className="flex items-center text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-neon" />
                <span>{event.location}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <Users className="w-5 h-5 mr-3 text-neon" />
                <span>{event.attendees} participants</span>
              </div>
              
              <div className="flex items-center text-gray-300">
                <Heart className="w-5 h-5 mr-3 text-neon" />
                <span>{event.savedCount || 0} personnes intéressées</span>
              </div>
              
              <div className="flex items-center text-gray-300">
                <Ticket className="w-5 h-5 mr-3 text-neon" />
                <span>
                  {event.price === 0 ? 'Gratuit' : `${event.price} € par personne`}
                </span>
              </div>
            </div>
          </div>
          
          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Description</h2>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>
          
          {/* Tags */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag: string) => (
                <span 
                  key={tag}
                  className="flex items-center bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-md transition-colors"
                >
                  <Tag className="w-3.5 h-3.5 mr-1.5" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          {/* Bouton d'inscription */}
          <div className="border-t border-gray-800 pt-6 mt-8">
            {registrationSuccess ? (
              <div className="bg-green-900 bg-opacity-30 border border-green-800 rounded-lg p-4 flex items-start">
                <CalendarCheck className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-green-500">Inscription confirmée !</h3>
                  <p className="text-gray-300 text-sm mt-1">
                    Vous recevrez un e-mail de confirmation avec tous les détails pour cet événement.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <span className="block text-lg font-bold text-white">Participez à cet événement</span>
                  <span className="text-gray-400">
                    {new Date(event.date) > new Date() ? (
                      <>L'événement a lieu {formatDistanceToNow(new Date(event.date), { addSuffix: true, locale: fr })}</>
                    ) : (
                      <>Cet événement est déjà passé</>
                    )}
                  </span>
                </div>
                
                <button 
                  onClick={handleEventRegistration}
                  disabled={isRegistering || new Date(event.date) < new Date()}
                  className={`
                    ${new Date(event.date) > new Date() ? 'bg-neon text-charbon hover:bg-neon/90' : 'bg-gray-700 cursor-not-allowed'}
                    font-medium px-8 py-3 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-neon/50 focus:ring-offset-2 focus:ring-offset-gray-900
                  `}
                >
                  {isRegistering ? 'Inscription en cours...' : (
                    new Date(event.date) > new Date() ? 'S\'inscrire à l\'événement' : 'Événement passé'
                  )}
                </button>
              </div>
            )}
            
            {registrationError && (
              <div className="mt-4 bg-red-900 bg-opacity-30 border border-red-800 rounded-lg p-3 text-red-500 text-sm">
                {registrationError}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Événements similaires */}
      {relatedEvents.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Événements similaires</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedEvents.map((relatedEvent: RelatedEvent) => (
              <Link 
                href={`/events/${relatedEvent.id}`} 
                key={relatedEvent.id}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500/20 hover:shadow-purple-500/5 transition-all"
              >
                <div className="relative h-48">
                  <Image
                    src={relatedEvent.imageUrl}
                    alt={relatedEvent.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                </div>
                <div className="p-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    relatedEvent.category === 'music' ? 'bg-purple-600 text-white' :
                    relatedEvent.category === 'fashion' ? 'bg-pink-600 text-white' :
                    'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  }`}>
                    {relatedEvent.category === 'music' ? 'Musique' : 
                    relatedEvent.category === 'fashion' ? 'Mode' : 
                    'Mode & Musique'}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">{relatedEvent.title}</h3>
                  <div className="flex items-center text-gray-400 text-sm mt-2">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDate(relatedEvent.date)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
