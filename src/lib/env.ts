/**
 * Validation des variables d'environnement au démarrage.
 * Toute variable manquante ou invalide lève une erreur immédiate.
 */
import { z } from 'zod';

const envSchema = z.object({
  // ── Application ─────────────────────────────────
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_APP_NAME: z.string().default('Worldwide Cultural Heritage'),

  // ── Base de données ──────────────────────────────
  DATABASE_URL: z.string().min(1, 'DATABASE_URL est requis'),

  // ── Authentication ───────────────────────────────
  NEXTAUTH_URL: z.string().url().default('http://localhost:3000'),
  NEXTAUTH_SECRET: z.string().min(16, 'NEXTAUTH_SECRET doit faire au moins 16 caractères'),

  // ── OAuth (optionnel en dev) ─────────────────────
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  DISCORD_CLIENT_ID: z.string().optional(),
  DISCORD_CLIENT_SECRET: z.string().optional(),
  GITHUB_ID: z.string().optional(),
  GITHUB_SECRET: z.string().optional(),

  // ── Redis / Cache ────────────────────────────────
  REDIS_URL: z.string().optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),

  // ── IA (tous optionnels — fallback mock) ─────────
  GROQ_API_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),

  // ── Musique ──────────────────────────────────────
  LASTFM_API_KEY: z.string().optional(),

  // ── Paiements ────────────────────────────────────
  STRIPE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),

  // ── Email ────────────────────────────────────────
  RESEND_API_KEY: z.string().optional(),

  // ── Monitoring ───────────────────────────────────
  NEXT_PUBLIC_SENTRY_DSN: z.string().optional(),

  // ── Analytics ────────────────────────────────────
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
  NEXT_PUBLIC_POSTHOG_HOST: z.string().url().optional(),
});

type Env = z.infer<typeof envSchema>;

function validateEnv(): Env {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const errors = result.error.issues
      .map((issue) => `  • ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');
    throw new Error(
      `\n❌ Variables d'environnement invalides:\n${errors}\n\n👉 Vérifie ton fichier .env`
    );
  }

  return result.data;
}

export const env = validateEnv();
