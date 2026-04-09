import { NextRequest } from 'next/server';
import { streamObject } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import { MusicStreamSchema, FashionStreamSchema, CulturalStreamSchema } from '@/lib/ai-schemas';

export const dynamic = 'force-dynamic';

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });

const PROMPTS: Record<string, { schema: typeof MusicStreamSchema | typeof FashionStreamSchema | typeof CulturalStreamSchema; prompt: (genres: string) => string }> = {
  music: {
    schema: MusicStreamSchema,
    prompt: (genres) =>
      `Generate 3 music track recommendations for genres: ${genres}. For each track, provide title, artist, genre, description (2-3 sentences), mood, and country of origin. Focus on cultural diversity.`,
  },
  fashion: {
    schema: FashionStreamSchema,
    prompt: (genres) =>
      `Generate 3 fashion look recommendations inspired by: ${genres}. For each look, provide title, style, description (2-3 sentences), colors (array), season, and occasion. Focus on cultural fashion trends.`,
  },
  cultural: {
    schema: CulturalStreamSchema,
    prompt: (genres) =>
      `Generate 3 cultural discovery items related to: ${genres}. For each item, provide title, culture, country, description (2-3 sentences), type (music/fashion/art/tradition/food), significance, and modernInfluence.`,
  },
};

export async function POST(request: NextRequest) {
  try {
    const { type = 'cultural', genres = 'world music, afrobeat, k-pop' } = await request.json();

    const config = PROMPTS[type] ?? PROMPTS.cultural;
    const model = groq('llama-3.3-70b-versatile');

    const result = streamObject({
      model,
      schema: config.schema as typeof CulturalStreamSchema,
      prompt: config.prompt(genres),
      maxOutputTokens: 1024,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('AI stream error:', error);
    return new Response(JSON.stringify({ error: 'AI streaming unavailable' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
