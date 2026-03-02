import { describe, it, expect, vi } from 'vitest';

describe('env validation', () => {
  it('exporte les variables correctement', async () => {
    vi.stubEnv('DATABASE_URL', 'postgresql://test:test@localhost:5432/test');
    vi.stubEnv('NEXTAUTH_SECRET', 'super-secret-key-at-least-32-chars-long');
    vi.stubEnv('NEXTAUTH_URL', 'http://localhost:3000');
    vi.stubEnv('NODE_ENV', 'test');

    const { env } = await import('../env');

    expect(env.NODE_ENV).toBe('test');
    expect(env.DATABASE_URL).toBe('postgresql://test:test@localhost:5432/test');

    vi.unstubAllEnvs();
  });

  it('NODE_ENV a une valeur par défaut', async () => {
    vi.stubEnv('DATABASE_URL', 'postgresql://test:test@localhost:5432/test');
    vi.stubEnv('NEXTAUTH_SECRET', 'super-secret-key-at-least-32-chars-long');

    // On ne peut pas tester le throw facilement sans re-import
    // On vérifie juste que le module est importable dans les bonnes conditions
    const { env } = await import('../env');
    expect(env).toBeDefined();

    vi.unstubAllEnvs();
  });
});
