'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useLocale } from 'next-intl';
import { fetchCurrencyRates } from '@/lib/api';
import { formatMoney, convertFromIDR } from '@/lib/format';

interface CurrencyContextType {
  currency: string;
  setCurrency: (c: string) => void;
  rates: Record<string, number>;
  format: (amountIDR: number, options?: Intl.NumberFormatOptions) => string;
  convert: (amountIDR: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'IDR',
  setCurrency: () => {},
  rates: {},
  format: (n) => String(n),
  convert: (n) => n,
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const [currency, setCurrencyState] = useState<string>('IDR');
  const [rates, setRates] = useState<Record<string, number>>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      // Load preference
      if (locale === 'id') {
        setCurrencyState('IDR');
      } else {
        const saved = localStorage.getItem('ganakara-currency') || 'USD';
        setCurrencyState(saved);
      }
  
      // Fetch live rates
      fetchCurrencyRates()
        .then(setRates)
        .catch((err) => console.warn('[currency] failed to load rates', err));
    }, 0);
    return () => clearTimeout(timer);
  }, [locale]);

  const setCurrency = (c: string) => {
    if (locale === 'id') return; // locked to IDR
    setCurrencyState(c);
    localStorage.setItem('ganakara-currency', c);
  };

  const format = useCallback(
    (amountIDR: number, options?: Intl.NumberFormatOptions) => {
      return formatMoney(amountIDR, currency, rates, options);
    },
    [currency, rates]
  );

  const convert = useCallback(
    (amountIDR: number) => {
      return convertFromIDR(amountIDR, currency, rates);
    },
    [currency, rates]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates, format, convert }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
