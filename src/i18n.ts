import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// Re-export client-safe constants from the shared locales file.
// ⚠️  Client components MUST import from '@/lib/locales', NOT from '@/i18n'
//     because this file imports next-intl/server (server-only) which
//     breaks the webpack client bundle.
export { locales, type Locale, defaultLocale, rtlLocales, isRTL } from '@/lib/locales';

import { locales, type Locale } from '@/lib/locales';

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;

  // Valider que la locale existe
  if (!locale || !locales.includes(locale as Locale)) {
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
    locale,
  };
});
