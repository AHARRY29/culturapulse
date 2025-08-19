'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n/config';
import { ChevronDownIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

// Mapping des codes de langue vers les noms complets
const languageNames: Record<Locale, { native: string; english: string; flag: string }> = {
  fr: { native: 'Français', english: 'French', flag: '🇫🇷' },
  en: { native: 'English', english: 'English', flag: '🇺🇸' },
  es: { native: 'Español', english: 'Spanish', flag: '🇪🇸' },
  de: { native: 'Deutsch', english: 'German', flag: '🇩🇪' },
  it: { native: 'Italiano', english: 'Italian', flag: '🇮🇹' },
  pt: { native: 'Português', english: 'Portuguese', flag: '🇵🇹' },
  ar: { native: 'العربية', english: 'Arabic', flag: '🇸🇦' },
  zh: { native: '中文', english: 'Chinese', flag: '🇨🇳' },
  ja: { native: '日本語', english: 'Japanese', flag: '🇯🇵' },
  ko: { native: '한국어', english: 'Korean', flag: '🇰🇷' },
  ru: { native: 'Русский', english: 'Russian', flag: '🇷🇺' },
  hi: { native: 'हिन्दी', english: 'Hindi', flag: '🇮🇳' },
  tr: { native: 'Türkçe', english: 'Turkish', flag: '🇹🇷' },
  nl: { native: 'Nederlands', english: 'Dutch', flag: '🇳🇱' },
  sv: { native: 'Svenska', english: 'Swedish', flag: '🇸🇪' },
  no: { native: 'Norsk', english: 'Norwegian', flag: '🇳🇴' },
  da: { native: 'Dansk', english: 'Danish', flag: '🇩🇰' },
  fi: { native: 'Suomi', english: 'Finnish', flag: '🇫🇮' },
  pl: { native: 'Polski', english: 'Polish', flag: '🇵🇱' },
  cs: { native: 'Čeština', english: 'Czech', flag: '🇨🇿' },
  hu: { native: 'Magyar', english: 'Hungarian', flag: '🇭🇺' },
  ro: { native: 'Română', english: 'Romanian', flag: '🇷🇴' },
  bg: { native: 'Български', english: 'Bulgarian', flag: '🇧🇬' },
  hr: { native: 'Hrvatski', english: 'Croatian', flag: '🇭🇷' },
  sk: { native: 'Slovenčina', english: 'Slovak', flag: '🇸🇰' },
  sl: { native: 'Slovenščina', english: 'Slovenian', flag: '🇸🇮' },
  et: { native: 'Eesti', english: 'Estonian', flag: '🇪🇪' },
  lv: { native: 'Latviešu', english: 'Latvian', flag: '🇱🇻' },
  lt: { native: 'Lietuvių', english: 'Lithuanian', flag: '🇱🇹' },
  mt: { native: 'Malti', english: 'Maltese', flag: '🇲🇹' }
};

interface LanguageSelectorProps {
  variant?: 'dropdown' | 'modal' | 'inline';
  showFlag?: boolean;
  showNativeName?: boolean;
  className?: string;
}

export default function LanguageSelector({
  variant = 'dropdown',
  showFlag = true,
  showNativeName = true,
  className = ''
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('common');

  const handleLanguageChange = (newLocale: Locale) => {
    startTransition(() => {
      // Remplacer la locale dans l'URL
      const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
      router.push(newPath);
      setIsOpen(false);
    });
  };

  const currentLanguage = languageNames[locale];

  if (variant === 'inline') {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {locales.map((lang) => (
          <button
            key={lang}
            onClick={() => handleLanguageChange(lang)}
            disabled={isPending || lang === locale}
            className={`
              px-3 py-1 rounded-full text-sm font-medium transition-all duration-200
              ${lang === locale 
                ? 'bg-purple-600 text-white shadow-md' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }
              ${isPending ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {showFlag && <span className="mr-1">{languageNames[lang].flag}</span>}
            {showNativeName ? languageNames[lang].native : lang.toUpperCase()}
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'modal') {
    return (
      <>
        <button
          onClick={() => setIsOpen(true)}
          className={`
            flex items-center space-x-2 px-4 py-2 rounded-lg
            bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700
            text-gray-700 dark:text-gray-300 transition-colors duration-200
            ${className}
          `}
        >
          <GlobeAltIcon className="w-5 h-5" />
          {showFlag && <span>{currentLanguage.flag}</span>}
          <span>{showNativeName ? currentLanguage.native : locale.toUpperCase()}</span>
        </button>

        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-md w-full max-h-96 overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {t('language')}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ✕
                </button>
              </div>
              
              <div className="p-4 max-h-80 overflow-y-auto">
                <div className="grid grid-cols-2 gap-2">
                  {locales.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLanguageChange(lang)}
                      disabled={isPending}
                      className={`
                        flex items-center space-x-3 p-3 rounded-lg text-left transition-all duration-200
                        ${lang === locale 
                          ? 'bg-purple-100 dark:bg-purple-900 text-purple-900 dark:text-purple-100 ring-2 ring-purple-500' 
                          : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                        }
                        ${isPending ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      {showFlag && <span className="text-xl">{languageNames[lang].flag}</span>}
                      <div>
                        <div className="font-medium">{languageNames[lang].native}</div>
                        <div className="text-sm opacity-75">{languageNames[lang].english}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Variant dropdown (par défaut)
  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className={`
          flex items-center space-x-2 px-3 py-2 rounded-lg
          bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700
          text-gray-700 dark:text-gray-300 transition-colors duration-200
          ${isPending ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        {showFlag && <span>{currentLanguage.flag}</span>}
        <span className="font-medium">
          {showNativeName ? currentLanguage.native : locale.toUpperCase()}
        </span>
        <ChevronDownIcon 
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {isOpen && (
        <>
          {/* Overlay pour fermer le dropdown */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-20 max-h-80 overflow-y-auto">
            <div className="p-2">
              {locales.map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  disabled={isPending}
                  className={`
                    w-full flex items-center space-x-3 p-2 rounded-md text-left transition-all duration-200
                    ${lang === locale 
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-900 dark:text-purple-100' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }
                    ${isPending ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  {showFlag && <span>{languageNames[lang].flag}</span>}
                  <div>
                    <div className="font-medium">{languageNames[lang].native}</div>
                    <div className="text-xs opacity-75">{languageNames[lang].english}</div>
                  </div>
                  {lang === locale && (
                    <div className="ml-auto">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
