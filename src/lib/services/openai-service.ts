// @ts-nocheck
/**
 * OpenAI Service — Stubbed for Worldwide Cultural Heritage
 * Use ai-service.ts (Groq) for AI recommendations instead.
 */

export class OpenAIService {
  async generateText(_systemPrompt: string, _userPrompt: string): Promise<string> {
    return 'Service OpenAI non configuré. Utilisez le service Groq à la place.';
  }

  async generatePlaylistRecommendation(_preferences: Record<string, unknown>): Promise<null> {
    return null;
  }

  async generateLookRecommendation(_preferences: Record<string, unknown>): Promise<null> {
    return null;
  }

  isConfigured(): boolean {
    return false;
  }
}

export const openAIService = new OpenAIService();
