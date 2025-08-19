export interface Event {
  id: string;
  title: string;
  description?: string;
  date: string; // ISO string format
  time?: string;
  category: string;
  price: number;
  location?: string;
  latitude?: number;
  longitude?: number;
  tags?: string[];
  imageUrl?: string;
  organizer?: string;
  attendees?: number;
  capacity?: number;
  // Ajoutez d'autres champs si nécessaire
}
