import { z } from 'zod';

// Schémas de base pour les entités

// Schéma pour User
export const UserSchema = z.object({
  id: z.string(),
  name: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  image: z.string().nullable().optional(),
});

// Schéma pour Comment
export const CommentSchema = z.object({
  id: z.string().optional(),
  content: z.string().min(1, 'Le commentaire ne peut pas être vide'),
  userId: z.string().optional(),
  user: UserSchema.optional(),
  createdAt: z.string().or(z.date()).optional(),
});

// Schéma pour Like
export const LikeSchema = z.object({
  userId: z.string(),
  postId: z.string(),
});

// Schéma pour Track
export const TrackSchema = z.object({
  id: z.string(),
  title: z.string(),
  artist: z.string(),
  duration: z.string(),
  thumbnail: z.string().optional(),
  url: z.string().url().optional(),
});

// Schéma pour ClothingItem
export const ClothingItemSchema = z.object({
  id: z.string().optional(),
  type: z.string().optional(),
  brand: z.string(),
  name: z.string(),
  color: z.string().optional(),
  price: z.string(),
  material: z.string().optional(),
  imageUrl: z.string().optional(),
  shopUrl: z.string().optional(),
  image: z.string().optional(),
  url: z.string().optional(),
});

// Schéma pour Post
export const PostSchema = z.object({
  content: z.string().min(1, 'Le contenu du post ne peut pas être vide'),
  type: z.enum(['Playlist', 'Look', 'UGC']),
  attachedData: z.any().optional(),
});

// Schéma pour la création d'un post
export const CreatePostSchema = z.object({
  content: z.string().min(1, 'Le contenu du post ne peut pas être vide').max(500, 'Le contenu du post ne peut pas dépasser 500 caractères'),
  type: z.enum(['Playlist', 'Look', 'UGC']).default('UGC'),
  attachedDataId: z.string().optional(),
});

// Schéma pour les préférences musicales
export const MusicPreferencesSchema = z.object({
  musicGenres: z.array(z.string()).min(1, 'Sélectionnez au moins un genre musical'),
  artists: z.array(z.string()).optional(),
  mood: z.string().optional(),
});

// Schéma pour les préférences de mode
export const FashionPreferencesSchema = z.object({
  styles: z.array(z.string()).min(1, 'Sélectionnez au moins un style vestimentaire'),
  colors: z.array(z.string()).min(1, 'Sélectionnez au moins une couleur préférée'),
  brands: z.array(z.string()).optional(),
  budget: z.enum(['economique', 'moyen', 'premium']).optional(),
  season: z.string().optional(),
});

// Schéma pour les requêtes de pagination
export const PaginationParamsSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
});
