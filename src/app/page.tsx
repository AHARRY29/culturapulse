import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

// La root redirige vers la locale détectée.
// Le middleware next-intl gère normalement cette redirection,
// mais cette page sert de fallback sécurisé.
export default function RootPage() {
  const headersList = headers();
  const acceptLanguage = headersList.get('accept-language') ?? 'fr';

  const supportedLocales = ['fr', 'en', 'es', 'de', 'it', 'pt', 'ar', 'zh', 'ja', 'ko', 'ru', 'hi', 'tr', 'nl'];
  const preferred = acceptLanguage.split(',')[0].split('-')[0].toLowerCase();
  const locale = supportedLocales.includes(preferred) ? preferred : 'fr';

  redirect(`/${locale}`);
}
