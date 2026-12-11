'use client';

import { useEffect, useState } from 'react';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { QuickInput } from '@/components/dashboard/QuickInput';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { DashboardChart } from '@/components/dashboard/DashboardChart';
import { CategoryPieChart } from '@/components/dashboard/CategoryPieChart';
import { fetchTransactions } from '@/lib/api';
import { Sparkles, CalendarDays, ArrowRight } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { formatDate } from '@/lib/date';
import { useSession } from 'next-auth/react';
import { useRouter } from '@/i18n/navigation';

interface Transaction {
  id: string;
  amount: string;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  source: string;
  occurred_at: string;
}

export default function Home() {
  // ALL HOOKS FIRST (React rules of hooks)
  const { status } = useSession();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const t = useTranslations('Dashboard');
  const locale = useLocale();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== 'authenticated') return;
    const loadData = () => {
      fetchTransactions()
        .then(setTransactions)
        .catch(console.error)
        .finally(() => setLoading(false));
    };
    loadData();
    const handler = () => loadData();
    window.addEventListener('ganakara:tx-created', handler);
    return () => window.removeEventListener('ganakara:tx-created', handler);
  }, [status]);

  // EARLY RETURNS (after all hooks)
  if (status === 'loading') {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-sm text-ink-muted">Loading...</div>
      </div>
    );
  }
  if (status === 'unauthenticated') return null;

  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const today = formatDate(new Date(), locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-sm text-ink-muted mt-1">{t('welcome')}</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-ink-muted bg-card px-4 py-2 rounded-full border border-card-border shadow-sm">
          <CalendarDays className="h-4 w-4 text-brand" />
          {today}
        </div>
      </div>

      <BalanceCard income={income} expense={expense} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative z-10">
            <QuickInput onSuccess={() => window.dispatchEvent(new Event('ganakara:tx-created'))} />
          </div>
          <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold">{t('recent')}</h2>
              <Link href="/journal" className="text-sm text-brand font-medium flex items-center gap-1 hover:underline">
                {t('seeAll')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <TransactionList data={transactions} loading={loading} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/10 to-transparent p-6 shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -top-4 h-24 w-24 bg-brand/10 blur-2xl rounded-full" />
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 bg-brand/20 rounded-lg"><Sparkles className="h-5 w-5 text-brand" /></div>
              <h2 className="text-base font-bold">AI Insight</h2>
            </div>
            <p className="text-sm text-ink-muted leading-relaxed">
              Gunakan tombol chat di pojok kanan bawah untuk bertanya pada Asisten AI tentang cara menghemat pengeluaranmu.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
            <h2 className="text-base font-bold mb-1">{t('chart7Days')}</h2>
            {loading ? (
              <div className="h-[250px] w-full animate-pulse bg-surface-border/20 rounded-lg mt-4" />
            ) : (
              <DashboardChart data={transactions} />
            )}
          </div>

          <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
            <h2 className="text-base font-bold mb-1">{t('categories')}</h2>
            {loading ? (
              <div className="h-[250px] w-full animate-pulse bg-surface-border/20 rounded-lg mt-4" />
            ) : (
              <CategoryPieChart data={transactions} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
