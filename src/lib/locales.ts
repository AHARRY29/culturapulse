/**
 * Client-safe i18n constants.
 * ⚠️  Do NOT import from '@/i18n' in client components — it imports
 *     next-intl/server (server-only) which breaks the webpack client bundle.
 *     Import from '@/lib/locales' instead.
 */

export const locales = [
  'fr', 'en', 'es', 'de', 'it', 'pt', 'ar', 'zh', 'ja', 'ko',
  'ru', 'hi', 'tr', 'nl', 'sv', 'no', 'da', 'fi', 'pl', 'cs',
  'hu', 'ro', 'bg', 'hr', 'sk', 'sl', 'et', 'lv', 'lt', 'mt'
] as const;

export type Locale = typeof locales[number];

export const defaultLocale: Locale = 'fr';

export const rtlLocales: Locale[] = ['ar'];

export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}
