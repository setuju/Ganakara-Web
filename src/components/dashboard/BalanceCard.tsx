'use client';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { formatCurrency } from '@/lib/currency';

export function BalanceCard({ income, expense }: { income: number; expense: number }) {
  const locale = useLocale();
  const t = useTranslations('Dashboard');
  const { currency } = useCurrency();
  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-blue-900 p-5 text-white shadow-md">
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div className="flex items-center gap-2 text-blue-100 mb-2">
            <Wallet className="h-4 w-4" /><p className="text-sm font-medium">{t("kpi.totalBalance")}</p>
          </div>
          <h2 className="text-3xl font-bold tabular-nums tracking-tight">{formatCurrency(balance, locale, currency)}</h2>
        </div>
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10 blur-xl"></div>
      </div>
      <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2 text-ink-muted mb-2">
          <TrendingUp className="h-4 w-4 text-semantic-income" /><p className="text-sm font-medium">{t("kpi.income")}</p>
        </div>
        <h3 className="text-2xl font-bold tabular-nums tracking-tight text-semantic-income">+ {formatCurrency(income, locale, currency)}</h3>
      </div>
      <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2 text-ink-muted mb-2">
          <TrendingDown className="h-4 w-4 text-semantic-expense" /><p className="text-sm font-medium">{t("kpi.expense")}</p>
        </div>
        <h3 className="text-2xl font-bold tabular-nums tracking-tight text-semantic-expense">- {formatCurrency(expense, locale, currency)}</h3>
      </div>
    </div>
  );
}
