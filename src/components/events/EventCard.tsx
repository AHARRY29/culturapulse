import React from 'react';
import type { Event } from '@/types/event';

interface EventCardProps {
  event: Event;
  onClick?: () => void;
  // Ajoutez d'autres props si nécessaire
}

const EventCard = ({ event, onClick }: EventCardProps) => {
  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow">
      {event.imageUrl && <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover rounded-t-lg mb-4" />}
      <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
      <p className="text-gray-600 text-sm mb-1">{new Date(event.date).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      {event.time && <p className="text-gray-500 text-sm mb-1">Heure: {event.time}</p>}
      <p className="text-gray-700 mb-1">Catégorie: {event.category}</p>
      <p className="text-lg font-bold text-indigo-600 mb-3">Prix: {event.price > 0 ? `${event.price.toFixed(2)} €` : 'Gratuit'}</p>
      {event.location && <p className="text-gray-500 text-sm mb-1">Lieu: {event.location}</p>}
      {/* Vous pouvez ajouter un bouton pour voir les détails ou s'inscrire ici */}
    </div>
  );
};

export default EventCard;
