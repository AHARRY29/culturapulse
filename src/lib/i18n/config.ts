import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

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

// Configuration des devises par région
export const currencyByLocale: Record<Locale, string> = {
  fr: 'EUR',
  en: 'USD',
  es: 'EUR',
  de: 'EUR',
  it: 'EUR',
  pt: 'EUR',
  ar: 'USD',
  zh: 'CNY',
  ja: 'JPY',
  ko: 'KRW',
  ru: 'RUB',
  hi: 'INR',
  tr: 'TRY',
  nl: 'EUR',
  sv: 'SEK',
  no: 'NOK',
  da: 'DKK',
  fi: 'EUR',
  pl: 'PLN',
  cs: 'CZK',
  hu: 'HUF',
  ro: 'RON',
  bg: 'BGN',
  hr: 'HRK',
  sk: 'EUR',
  sl: 'EUR',
  et: 'EUR',
  lv: 'EUR',
  lt: 'EUR',
  mt: 'EUR'
};

// Configuration next-intl
export default getRequestConfig(async ({ locale }) => {
  // Valider que la locale existe
  if (!locales.includes(locale as Locale)) notFound();

  return {
    messages: (await import(`../../../messages/${locale}.json`)).default,
    timeZone: 'Europe/Paris', // Peut être dynamique selon la locale
    now: new Date(),
    formats: {
      dateTime: {
        short: {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        },
        long: {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: 'numeric',
          minute: 'numeric'
        }
      },
      number: {
        currency: {
          style: 'currency',
          currency: currencyByLocale[locale as Locale]
        }
      }
    }
  };
});

// Utilitaires pour la détection de langue
export function getLocaleFromHeaders(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  
  // Parse Accept-Language header
  const languages = acceptLanguage
    .split(',')
    .map(lang => {
      const [code, q = '1'] = lang.trim().split(';q=');
      return { code: code.split('-')[0], quality: parseFloat(q) };
    })
    .sort((a, b) => b.quality - a.quality);

  // Trouver la première langue supportée
  for (const { code } of languages) {
    if (locales.includes(code as Locale)) {
      return code as Locale;
    }
  }

  return defaultLocale;
}

// Détection de locale par géolocalisation (à implémenter avec une API)
export async function getLocaleFromGeo(ip?: string): Promise<Locale> {
  // TODO: Implémenter avec une API de géolocalisation
  // Pour l'instant, retourne la locale par défaut
  return defaultLocale;
}

// Vérifier si une locale utilise RTL
export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}
