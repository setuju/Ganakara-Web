'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLocale } from 'next-intl';

interface CurrencyContextType {
  currency: string;
  setCurrency: (c: string) => void;
}

const CurrencyContext = createContext<CurrencyContextType>({ currency: 'IDR', setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const [currency, setCurrencyState] = useState<string>('IDR');

  useEffect(() => {
    // Load dari localStorage, tapi kunci IDR jika locale = id
    if (locale === 'id') {
      setCurrencyState('IDR');
    } else {
      const saved = localStorage.getItem('ganakara-currency') || 'USD';
      setCurrencyState(saved);
    }
  }, [locale]);

  const setCurrency = (c: string) => {
    if (locale === 'id') return; // Kunci IDR untuk bahasa Indonesia
    setCurrencyState(c);
    localStorage.setItem('ganakara-currency', c);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
