'use client';

import { useLocale } from 'next-intl';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Coins } from 'lucide-react';

export function CurrencySwitcher() {
  const locale = useLocale();
  const { currency, setCurrency } = useCurrency();

  // Jika bahasa Indonesia, kunci ke IDR
  if (locale === 'id') return null;

  return (
    <div className="flex items-center gap-1 border border-card-border rounded-md px-2 py-1 bg-surface dark:bg-card">
      <Coins className="h-3.5 w-3.5 text-ink-muted" />
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="bg-transparent text-sm font-medium text-ink outline-none cursor-pointer pr-1"
      >
        <option value="USD">USD</option>
        <option value="GBP">GBP</option>
        <option value="EUR">EUR</option>
        <option value="AUD">AUD</option>
        <option value="CAD">CAD</option>
        <option value="SGD">SGD</option>
        <option value="JPY">JPY</option>
      </select>
    </div>
  );
}
