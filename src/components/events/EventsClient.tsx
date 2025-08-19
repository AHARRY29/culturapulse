'use client';

import React from 'react';
const { useState, useEffect } = React;
import type { Event } from '@/types/event';
import EventCard from './EventCard';
import EventModal from './EventModal';
// Remplaçons les icons par des alternatives lucide-react
import { Search, MapPin, Calendar, Tag, DollarSign, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { useSession } from 'next-auth/react';
// Utilisons une solution temporaire en attendant d'installer react-hot-toast
const toast = {
  success: (message: string) => console.log('Success:', message),
  error: (message: string) => console.error('Error:', message)
};
import { useRouter } from 'next/navigation';
import { calculateDistance } from '@/utils/geolocation';
import { format, parseISO, isValid } from 'date-fns';
import { fr } from 'date-fns/locale'; 

interface EventsClientProps {
  initialEvents: Event[];
  userLocation?: { latitude: number; longitude: number };
  error?: string;
}

interface Filters {
  searchQuery: string;
  selectedCategory: string;
  priceRange: { min: number; max: number };
  dateRange: { start: string | null; end: string | null };
  distance: number;
  sortBy: 'date' | 'distance' | 'price';
  sortOrder: 'asc' | 'desc';
}

const EventsClient: React.FC<EventsClientProps> = ({ initialEvents, userLocation, error: initialError }: EventsClientProps) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [events, setEvents] = React.useState<Event[]>(initialEvents);
  const [filteredEvents, setFilteredEvents] = React.useState<Event[]>(initialEvents);
  const [selectedEvent, setSelectedEvent] = React.useState<Event | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(initialError || null);
  const [showAdvancedFilters, setShowAdvancedFilters] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const eventsPerPage = 12;

  const [filters, setFilters] = React.useState<Filters>({
    searchQuery: '',
    selectedCategory: 'all',
    priceRange: { min: 0, max: 1000 },
    dateRange: { start: null, end: null },
    distance: 50, // km
    sortBy: 'date',
    sortOrder: 'asc',
  });

  React.useEffect(() => {
    if (initialError) {
      toast.error(`Erreur initiale: ${initialError}`);
    }
  }, [initialError]);

  const fetchEvents = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/events');
      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des événements');
      }
      const data = await response.json();
      setEvents(data.events || []);
      setFilteredEvents(data.events || []); 
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    let tempEvents = [...events];

    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      tempEvents = tempEvents.filter(event => 
        event.title.toLowerCase().includes(query) ||
        (event.description && event.description.toLowerCase().includes(query)) || // Vérifier si description existe
        (event.tags && event.tags.some((tag: string) => tag.toLowerCase().includes(query)))
      );
    }

    if (filters.selectedCategory !== 'all') {
      tempEvents = tempEvents.filter(event => event.category === filters.selectedCategory);
    }

    tempEvents = tempEvents.filter(event => 
      event.price >= filters.priceRange.min && event.price <= filters.priceRange.max
    );

    if (filters.dateRange.start && filters.dateRange.end) {
      const startDate = parseISO(filters.dateRange.start);
      const endDate = parseISO(filters.dateRange.end);
      if (isValid(startDate) && isValid(endDate)) {
        tempEvents = tempEvents.filter(event => {
          const eventDate = parseISO(event.date);
          return isValid(eventDate) && eventDate >= startDate && eventDate <= endDate;
        });
      }
    } else if (filters.dateRange.start) {
      const startDate = parseISO(filters.dateRange.start);
      if (isValid(startDate)) {
        tempEvents = tempEvents.filter(event => {
          const eventDate = parseISO(event.date);
          return isValid(eventDate) && eventDate >= startDate;
        });
      }
    } else if (filters.dateRange.end) {
      const endDate = parseISO(filters.dateRange.end);
      if (isValid(endDate)) {
        tempEvents = tempEvents.filter(event => {
          const eventDate = parseISO(event.date);
          return isValid(eventDate) && eventDate <= endDate;
        });
      }
    }
    
    if (userLocation) {
      tempEvents = tempEvents.filter(event => {
        if (event.latitude && event.longitude) {
          const distanceToEvent = calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            event.latitude,
            event.longitude
          );
          return distanceToEvent <= filters.distance;
        }
        return false;
      });
    }

    tempEvents.sort((a, b) => {
      let comparison = 0;
      if (filters.sortBy === 'date') {
        const dateA = parseISO(a.date);
        const dateB = parseISO(b.date);
        if (isValid(dateA) && isValid(dateB)) comparison = dateA.getTime() - dateB.getTime();
      } else if (filters.sortBy === 'price') {
        comparison = a.price - b.price;
      } else if (filters.sortBy === 'distance' && userLocation) {
        const distA = (a.latitude && a.longitude) ? calculateDistance(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude) : Infinity;
        const distB = (b.latitude && b.longitude) ? calculateDistance(userLocation.latitude, userLocation.longitude, b.latitude, b.longitude) : Infinity;
        comparison = distA - distB;
      }
      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredEvents(tempEvents);
    setCurrentPage(1);
  }, [filters, events, userLocation]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev: Filters) => ({
      ...prev,
      [name]: name === 'distance' || name === 'priceRange.min' || name === 'priceRange.max' ? Number(value) : value,
    }));
  };

  const handlePriceRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev: Filters) => ({
      ...prev,
      priceRange: {
        ...prev.priceRange,
        [name as 'min' | 'max']: Number(value)
      }
    }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev: Filters) => ({
      ...prev,
      dateRange: {
        ...prev.dateRange,
        [name as 'start' | 'end']: value ? value : null
      }
    }));
  };

  const handleSortChange = (sortByValue: Filters['sortBy']) => {
    setFilters((prev: Filters) => ({
      ...prev,
      sortBy: sortByValue,
      sortOrder: prev.sortBy === sortByValue && prev.sortOrder === 'asc' ? 'desc' : 'asc',
    }));
  };

  const openModal = (event: Event) => {
    setSelectedEvent(event);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

  if (isLoading && !initialEvents.length) return <p className="text-center text-gray-500 py-8">Chargement des événements...</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Découvrez les Événements</h1>

      <div className="mb-8 p-6 bg-white rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <label htmlFor="searchQuery" className="block text-sm font-medium text-gray-700 mb-1">Rechercher</label>
            <div className="relative rounded-md shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                name="searchQuery"
                id="searchQuery"
                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2"
                placeholder="Nom, lieu, mot-clé..."
                value={filters.searchQuery}
                onChange={handleFilterChange}
              />
            </div>
          </div> 

          <div>
            <label htmlFor="selectedCategory" className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
            <select
              id="selectedCategory"
              name="selectedCategory"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              value={filters.selectedCategory}
              onChange={handleFilterChange}
            >
              <option value="all">Toutes</option>
              <option value="Concert">Concert</option>
              <option value="Festival">Festival</option>
              <option value="Théâtre">Théâtre</option>
              <option value="Exposition">Exposition</option>
              <option value="Sport">Sport</option>
              <option value="Conférence">Conférence</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          <div className="lg:col-start-3 flex justify-end">
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <SlidersHorizontal className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
              Filtres avancés
              {showAdvancedFilters ? <ChevronUp className="ml-2 h-5 w-5" /> : <ChevronDown className="ml-2 h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {showAdvancedFilters && (
        <div className="mb-8 p-6 bg-white rounded-lg shadow-lg transition-all duration-300 ease-in-out">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">Filtres Avancés</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gamme de prix</label>
              <div className="flex items-center space-x-2">
                <input 
                  type="number" 
                  name="min" 
                  value={filters.priceRange.min} 
                  onChange={handlePriceRangeChange} 
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="Min"
                />
                <span>-</span>
                <input 
                  type="number" 
                  name="max" 
                  value={filters.priceRange.max} 
                  onChange={handlePriceRangeChange} 
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  placeholder="Max"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <div className="flex items-center space-x-2">
                <input 
                  type="date" 
                  name="start" 
                  value={filters.dateRange.start || ''} 
                  onChange={handleDateChange} 
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                />
                <span>-</span>
                <input 
                  type="date" 
                  name="end" 
                  value={filters.dateRange.end || ''} 
                  onChange={handleDateChange} 
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                />
              </div>
            </div>

            {userLocation && (
              <div>
                <label htmlFor="distance" className="block text-sm font-medium text-gray-700 mb-1">Distance (max. {filters.distance} km)</label>
                <input
                  type="range"
                  id="distance"
                  name="distance"
                  min="1"
                  max="200"
                  value={filters.distance}
                  onChange={handleFilterChange} 
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>
            )}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-700 mb-3">Trier par</h3>
            <div className="flex flex-wrap gap-3">
              {(['date', 'price', 'distance'] as Filters['sortBy'][]).map((option) => (
                <button
                  key={option}
                  onClick={() => handleSortChange(option)}
                  disabled={option === 'distance' && !userLocation}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors
                    ${filters.sortBy === option 
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }
                    ${option === 'distance' && !userLocation ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  {option === 'date' ? 'Date' : option === 'price' ? 'Prix' : 'Distance'}
                  <div className="flex items-center">
                    {filters.sortOrder === 'asc' ? <ChevronUp className="h-5 w-5 text-gray-500" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event: Event) => (
            <div key={event.id}>
              <EventCard event={event} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-8">Aucun événement ne correspond à vos critères.</p>
      )}

      {totalPages > 1 && (
        <div className="mt-12 flex justify-center">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNumber => (
            <button
              key={pageNumber}
              onClick={() => handlePageChange(pageNumber)}
              className={`mx-1 px-4 py-2 rounded-md text-sm font-medium
                ${currentPage === pageNumber 
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }
              `}
            >
              {pageNumber}
            </button>
          ))}
        </div>
      )}

      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={closeModal} />
      )}
    </div>
  );
};

export default EventsClient;
