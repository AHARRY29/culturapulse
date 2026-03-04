import { z } from 'zod';

export const MusicItemSchema = z.object({
  title: z.string(),
  artist: z.string(),
  genre: z.string(),
  description: z.string(),
  mood: z.string().optional(),
  bpm: z.number().optional(),
  origin: z.string().optional(),
});

export const MusicStreamSchema = z.object({
  tracks: z.array(MusicItemSchema),
});

export const FashionItemSchema = z.object({
  title: z.string(),
  style: z.string(),
  description: z.string(),
  colors: z.array(z.string()).optional(),
  season: z.string().optional(),
  occasion: z.string().optional(),
  origin: z.string().optional(),
});

export const FashionStreamSchema = z.object({
  looks: z.array(FashionItemSchema),
});

export const CulturalItemSchema = z.object({
  title: z.string(),
  culture: z.string().optional(),
  country: z.string().optional(),
  description: z.string(),
  type: z.string().optional(),
  significance: z.string().optional(),
  modernInfluence: z.string().optional(),
});

export const CulturalStreamSchema = z.object({
  discoveries: z.array(CulturalItemSchema),
});

export type MusicItem = z.infer<typeof MusicItemSchema>;
export type FashionItem = z.infer<typeof FashionItemSchema>;
export type CulturalItem = z.infer<typeof CulturalItemSchema>;
