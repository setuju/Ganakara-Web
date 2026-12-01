'use client';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { formatCurrency } from '@/lib/currency';

export function BalanceCard({ income, expense }: { income: number; expense: number }) {
  const locale = useLocale();
  const { currency } = useCurrency();
  const t = useTranslations('Dashboard');
  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Main Balance Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-blue-900 p-6 text-white shadow-lg">
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-blue-100">
              <Wallet className="h-5 w-5" />
              <p className="text-sm font-medium">{t('kpi.totalBalance')}</p>
            </div>
            <span className="bg-white/20 text-xs font-bold px-2 py-1 rounded-full">{currency}</span>
          </div>
          <h2 className="text-4xl font-extrabold tabular-nums tracking-tight">{formatCurrency(balance, locale, currency)}</h2>
        </div>
        <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
        <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-blue-400/20 blur-xl"></div>
      </div>

      {/* Income Card */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-ink-muted">
              <div className="p-1.5 bg-semantic-income/10 rounded-lg"><TrendingUp className="h-4 w-4 text-semantic-income" /></div>
              <p className="text-sm font-medium">{t('kpi.income')}</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-semantic-income" />
          </div>
          <h3 className="text-2xl font-bold tabular-nums tracking-tight text-semantic-income">+ {formatCurrency(income, locale, currency)}</h3>
        </div>
      </div>

      {/* Expense Card */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-ink-muted">
              <div className="p-1.5 bg-semantic-expense/10 rounded-lg"><TrendingDown className="h-4 w-4 text-semantic-expense" /></div>
              <p className="text-sm font-medium">{t('kpi.expense')}</p>
            </div>
            <ArrowDownRight className="h-5 w-5 text-semantic-expense" />
          </div>
          <h3 className="text-2xl font-bold tabular-nums tracking-tight text-semantic-expense">- {formatCurrency(expense, locale, currency)}</h3>
        </div>
      </div>
    </div>
  );
}
