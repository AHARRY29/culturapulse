import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// Configuration des langues supportées
export const locales = [
  'fr', 'en', 'es', 'de', 'it', 'pt', 'ar', 'zh', 'ja', 'ko', 
  'ru', 'hi', 'tr', 'nl', 'sv', 'no', 'da', 'fi', 'pl', 'cs',
  'hu', 'ro', 'bg', 'hr', 'sk', 'sl', 'et', 'lv', 'lt', 'mt'
] as const;

export type Locale = typeof locales[number];
export const defaultLocale: Locale = 'fr';

// Configuration des langues RTL
export const rtlLocales: Locale[] = ['ar'];

// Vérifier si une locale utilise RTL
export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}

export default getRequestConfig(async ({ locale }) => {
  // Valider que la locale existe
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Fallback to English if translation file doesn't exist for this locale
  let messages;
  try {
    messages = (await import(`../messages/${locale}.json`)).default;
  } catch {
    messages = (await import('../messages/en.json')).default;
  }

  return {
    messages,
    timeZone: 'Europe/Paris',
    now: new Date(),
    locale
  };
});
