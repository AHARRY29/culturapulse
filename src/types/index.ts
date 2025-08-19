// Fichier d'export central pour tous les types utilisés dans UrbanPulse

// Types de session NextAuth étendus
export interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string | null;
}

export interface ExtendedSession {
  user?: SessionUser;
  expires: string;
}

// Types pour le système social
export interface User {
  id: string;
  name: string;
  image: string;
  email?: string;
  role?: string;
  subscriptionStatus?: string;
  subscriptionTier?: string;
  isBetaTester?: boolean;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  user: User;
  userId: string;
  postId: string;
}

export interface Like {
  id: string;
  user: User;
  userId: string;
  postId: string;
  createdAt: string;
}

export interface Post {
  id: string;
  content: string;
  type: 'Playlist' | 'Look' | 'UGC'; // UGC = User Generated Content
  attachedData?: any; // Playlist ou Look
  createdAt: string;
  updatedAt?: string;
  user: User;  // Pour compatibilité avec certains composants
  author: User; // Format standard de l'API
  likes: Like[];
  comments: Comment[];
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
  isLiked?: boolean;
  _count?: {
    comments: number;
    likes: number;
  };
}

// Types pour la pagination
export interface PaginationParams {
  page: number;
  limit: number;
  totalItems?: number;
}

export interface PaginationData {
  page: number;
  limit: number;
  totalItems: number;
  totalPosts: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationData;
}

export interface PostResponse {
  posts: Post[];
  pagination: PaginationData;
}

// Types pour les recommandations musicales
export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  year?: string;
  duration?: string;
  genre?: string;
  streamingLink?: string;
  thumbnail?: string;
  url?: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  image?: string; // Pour compatibilité
  tracks: Track[];
  mood?: string;
  tags: string[];
  generatedDate: string;
}

// Types pour les recommandations de looks
export interface ClothingItem {
  id?: string;           // Ajout pour compatibilité LookCard
  type?: string;         // Rendu optionnel pour compatibilité
  brand: string;
  name: string;
  color?: string;        // Rendu optionnel pour compatibilité
  price: string;
  material?: string;
  imageUrl?: string;
  shopUrl?: string;
  image?: string;        // Alternative à imageUrl dans certains composants
  url?: string;          // Alternative à shopUrl dans certains composants
}

export interface Look {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  image?: string; // Pour compatibilité
  style: string;
  occasion: string;
  season: string;
  items: ClothingItem[];
  tags: string[];
  generatedDate: string;
}

// Types pour les préférences utilisateur
export interface UserPreference {
  id: string;
  userId: string;
  musicGenres: string[];
  artists: string[];
  clothingStyles: string[];
  favoriteColors: string[];
  budget?: string;
  season?: string;
  createdAt: string;
  updatedAt: string;
}
