'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { TrendingUp } from 'lucide-react';

const CURRENCIES = ['USD', 'GBP', 'EUR', 'AUD', 'CAD', 'SGD', 'JPY'];

export default function CurrencyPage() {
  const t = useTranslations('Currency');
  const locale = useLocale();
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  // Converter State
  const [idrAmount, setIdrAmount] = useState<string>('10000');
  const [targetCurrency, setTargetCurrency] = useState<string>('USD');

  useEffect(() => {
    // Fetch rates from Frankfurter API (Base IDR)
    fetch(`https://api.frankfurter.app/latest?from=IDR&to=${CURRENCIES.join(',')}`)
      .then(res => res.json())
      .then(data => {
        if (data.rates) {
          setRates(data.rates);
          setLastUpdated(data.date);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const convertedAmount = (parseFloat(idrAmount) || 0) * (rates[targetCurrency] || 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-sm text-ink-muted">{t('subtitle')}</p>
      </div>

      {loading ? (
        <div className="p-8 text-center text-ink-muted animate-pulse">Memuat data kurs...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CURRENCIES.map(curr => (
              <div key={curr} className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-lg text-ink">{curr}</span>
                  <TrendingUp className="h-4 w-4 text-semantic-income" />
                </div>
                <p className="text-xs text-ink-muted mb-1">{t('baseRate')}</p>
                <h3 className="text-2xl font-bold tabular-nums text-brand">
                  {rates[curr]?.toFixed(4) || '0.0000'} {curr}
                </h3>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm max-w-2xl mt-8">
            <h2 className="text-lg font-bold mb-4">{t('converterTitle')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-muted mb-1">{t('amountIDR')}</label>
                <input 
                  type="number" 
                  value={idrAmount}
                  onChange={(e) => setIdrAmount(e.target.value)}
                  className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-muted mb-1">{t('targetCurrency')}</label>
                <select
                  value={targetCurrency}
                  onChange={(e) => setTargetCurrency(e.target.value)}
                  className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                >
                  {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            
            <div className="mt-6 p-4 rounded-xl bg-brand/10 border border-brand/20">
              <p className="text-sm text-ink-muted mb-1">{t('result')}</p>
              <h3 className="text-3xl font-bold text-brand tabular-nums">
                {convertedAmount.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US', { style: 'currency', currency: targetCurrency, maximumFractionDigits: 2 })}
              </h3>
            </div>
          </div>
          
          <p className="text-xs text-ink-muted mt-4">{t('updatedAt')}: {lastUpdated}</p>
        </>
      )}
    </div>
  );
}
