import { getRequestConfig } from 'next-intl/server';
import { locales, type Locale } from '@/lib/i18n/config';

export default getRequestConfig(async ({ locale }) => {
  // Valider que la locale est supportée
  const validLocale: string = locales.includes(locale as Locale) ? locale! : 'fr';
  
  return {
    locale: validLocale,
    messages: (await import(`../messages/${validLocale}.json`)).default
  };
});
