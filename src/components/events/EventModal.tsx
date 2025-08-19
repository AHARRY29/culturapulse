'use client';

import React from 'react';
import type { Event } from '@/types/event';

interface EventModalProps {
  event: Event | null;
  onClose: () => void;
}

const EventModal = ({ event, onClose }: EventModalProps) => {
  if (!event) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-lg w-full">
        <h2 className="text-2xl font-bold mb-4">{event.title}</h2>
        {event.imageUrl && <img src={event.imageUrl} alt={event.title} className="w-full h-64 object-cover rounded-lg mb-4" />}
        <p className="text-gray-700 mb-2"><strong>Date:</strong> {new Date(event.date).toLocaleDateString('fr-FR')} {event.time}</p>
        <p className="text-gray-700 mb-2"><strong>Catégorie:</strong> {event.category}</p>
        <p className="text-gray-700 mb-2"><strong>Prix:</strong> {event.price > 0 ? `${event.price.toFixed(2)} €` : 'Gratuit'}</p>
        {event.location && <p className="text-gray-700 mb-2"><strong>Lieu:</strong> {event.location}</p>}
        {event.description && <p className="text-gray-600 mb-4 whitespace-pre-wrap">{event.description}</p>}
        {event.tags && event.tags.length > 0 && (
          <div className="mb-4">
            <strong>Tags:</strong> {event.tags.map((tag: string) => <span key={tag} className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{tag}</span>)}
          </div>
        )}
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
        >
          Fermer
        </button>
      </div>
    </div>
  );
};

export default EventModal;
