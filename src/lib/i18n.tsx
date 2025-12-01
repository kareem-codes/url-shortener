"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import enTranslations from '../../translations/en.json';
import arTranslations from '../../translations/ar.json';

type Locale = 'en' | 'ar';
type Translations = typeof enTranslations;

const translations: Record<Locale, Translations> = {
  en: enTranslations,
  ar: arTranslations,
};

// Server-side translation function
export function getServerTranslations(locale: Locale = 'en') {
  return (key: string, replacements?: Record<string, string>) => {
    const keys = key.split('.');
    let value: any = translations[locale];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key} for locale: ${locale}`);
        return key;
      }
    }
    
    let result = typeof value === 'string' || typeof value === 'number' ? String(value) : key;
    
    // Apply replacements if provided
    if (replacements) {
      Object.entries(replacements).forEach(([placeholder, replacement]) => {
        result = result.replace(`{${placeholder}}`, replacement);
      });
    }
    
    return result;
  };
}

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Get locale from localStorage or default to 'en'
    const savedLocale = localStorage.getItem('locale') as Locale | null;
    if (savedLocale && (savedLocale === 'en' || savedLocale === 'ar')) {
      setLocaleState(savedLocale);
    }
    setMounted(true);
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
    // Update document direction for RTL support
    document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLocale;
  };

  // Update direction on mount and when locale changes
  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = locale;
    }
  }, [locale, mounted]);

  if (!mounted) {
    // Return with default locale during SSR/initial render
    return <LocaleContext.Provider value={{ locale: 'en', setLocale: () => {} }}>
      {children}
    </LocaleContext.Provider>;
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}

export function useTranslations() {
  const { locale } = useLocale();
  
  return (key: string) => {
    const keys = key.split('.');
    let value: any = translations[locale];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key} for locale: ${locale}`);
        return key; // Return key if not found
      }
    }
    
    return typeof value === 'string' || typeof value === 'number' ? String(value) : key;
  };
}
