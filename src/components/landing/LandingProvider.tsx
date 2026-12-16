'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { LANDING_CONTENT, type LandingContent, type LandingLocale } from '@/lib/landing-content';
import { detectClientLocale, setLandingLocale } from '@/lib/landing-locale';

interface LandingContextType {
  locale: LandingLocale;
  setLocale: (l: LandingLocale) => void;
  t: LandingContent;
}

const LandingContext = createContext<LandingContextType | undefined>(undefined);

export function LandingProvider({
  initialLocale,
  children,
}: {
  initialLocale: LandingLocale;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<LandingLocale>(initialLocale);

  // On mount: check localStorage + timezone, may override server-detected locale
  useEffect(() => {
    const timer = setTimeout(() => {
      const detected = detectClientLocale(initialLocale);
      if (detected !== locale) {
        setLocaleState(detected);
        document.documentElement.lang = detected;
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [initialLocale, locale]);

  const setLocale = (newLocale: LandingLocale) => {
    setLocaleState(newLocale);
    setLandingLocale(newLocale);
  };

  return (
    <LandingContext.Provider value={{ locale, setLocale, t: LANDING_CONTENT[locale] }}>
      {children}
    </LandingContext.Provider>
  );
}

export function useLanding() {
  const ctx = useContext(LandingContext);
  if (!ctx) throw new Error('useLanding must be used within LandingProvider');
  return ctx;
}
