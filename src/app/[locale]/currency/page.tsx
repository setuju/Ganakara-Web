'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { TrendingUp, ArrowRightLeft, Loader2 } from 'lucide-react';
import { formatCurrency } from '@/lib/currency';

const CURRENCIES = ['USD', 'GBP', 'EUR', 'AUD', 'CAD', 'SGD', 'JPY'];
// Fallback rates (1 IDR = X Foreign) - Used if API fails
const FALLBACK_RATES = { USD: 1/16250, GBP: 1/20500, EUR: 1/17500, AUD: 1/10600, CAD: 1/11900, SGD: 1/12100, JPY: 1/108 };

export default function CurrencyPage() {
  const t = useTranslations('Currency');
  
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  
  // Converter State
  const [targetCurrency, setTargetCurrency] = useState<string>('USD');
  const [idrAmount, setIdrAmount] = useState<string>('1000000');
  const [foreignAmount, setForeignAmount] = useState<string>('');

  useEffect(() => {
    fetch(`https://api.frankfurter.app/latest?from=IDR&to=${CURRENCIES.join(',')}`)
      .then(res => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then(data => {
        if (data && data.rates) {
          setRates(data.rates);
          setLastUpdated(data.date);
        } else {
          throw new Error('Invalid data');
        }
      })
      .catch((err) => {
        console.warn('Using fallback rates due to API error:', err);
        setRates(FALLBACK_RATES);
        setLastUpdated(new Date().toISOString().split('T')[0] + ' (Fallback)');
      })
      .finally(() => setLoading(false));
  }, []);

  // Calculate initial foreign amount when rates load
  useEffect(() => {
    if (!loading && rates[targetCurrency]) {
      const idr = parseFloat(idrAmount) || 0;
      setForeignAmount((idr * rates[targetCurrency]).toFixed(2));
    }
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, rates, targetCurrency]);

  const handleIdrChange = (val: string) => {
    setIdrAmount(val);
    const num = parseFloat(val) || 0;
    const rate = rates[targetCurrency] || 0;
    setForeignAmount((num * rate).toFixed(2));
  };

  const handleForeignChange = (val: string) => {
    setForeignAmount(val);
    const num = parseFloat(val) || 0;
    const rate = rates[targetCurrency] || 0;
    if (rate > 0) {
      setIdrAmount((num / rate).toFixed(0));
    } else {
      setIdrAmount('0');
    }
  };

  const handleCurrencyChange = (curr: string) => {
    setTargetCurrency(curr);
    const idr = parseFloat(idrAmount) || 0;
    const rate = rates[curr] || 0;
    setForeignAmount((idr * rate).toFixed(2));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-sm text-ink-muted">{t('subtitle')}</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center p-12 text-ink-muted">
          <Loader2 className="h-6 w-6 animate-spin mr-2" /> Memuat data kurs...
        </div>
      ) : (
        <>
          {/* Rates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CURRENCIES.map(curr => {
              const rate = rates[curr] || 0;
              // Show "1 [Currency] = X IDR"
              const reverseRate = rate > 0 ? (1 / rate) : 0;
              return (
                <div key={curr} className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-lg text-ink">{curr}</span>
                    <TrendingUp className="h-4 w-4 text-semantic-income" />
                  </div>
                  <p className="text-xs text-ink-muted mb-1">{t('rateLabel')} {curr} =</p>
                  <h3 className="text-xl font-bold tabular-nums text-brand">
                    {formatCurrency(reverseRate, 'id', 'IDR')}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Converter */}
          <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm max-w-3xl mt-8">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <ArrowRightLeft className="h-5 w-5 text-brand" />
              {t('converterTitle')}
            </h2>
            
            <div className="flex flex-col md:flex-row items-center gap-4">
              {/* IDR Input */}
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-ink-muted mb-1">{t('amountIDR')}</label>
                <input 
                  type="number" 
                  value={idrAmount}
                  onChange={(e) => handleIdrChange(e.target.value)}
                  className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-3 text-lg font-medium focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand text-ink"
                />
              </div>

              {/* Swap Icon */}
              <div className="hidden md:flex flex-col items-center justify-center pt-6">
                <ArrowRightLeft className="h-5 w-5 text-ink-muted" />
              </div>

              {/* Foreign Input */}
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-ink-muted">{t('amountTarget')}</label>
                  <select
                    value={targetCurrency}
                    onChange={(e) => handleCurrencyChange(e.target.value)}
                    className="bg-transparent text-sm font-bold text-brand outline-none cursor-pointer"
                  >
                    {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <input 
                  type="number" 
                  value={foreignAmount}
                  onChange={(e) => handleForeignChange(e.target.value)}
                  className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-3 text-lg font-medium focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand text-ink"
                />
              </div>
            </div>
            
            <p className="text-xs text-ink-muted mt-6 text-center border-t border-card-border pt-4">
              {t('updatedAt')}: {lastUpdated}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
