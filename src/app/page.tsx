'use client';

import { useEffect, useState } from 'react';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { QuickInput } from '@/components/dashboard/QuickInput';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { fetchTransactions } from '@/lib/api';

interface Transaction {
  id: string; amount: string; type: 'income' | 'expense'; category: string;
  raw_text: string; source: string; occurred_at: string;
}

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    fetchTransactions().then(setTransactions).catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { loadData(); }, []);

  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + parseFloat(t.amount), 0);

  return (
    <div className="space-y-6">
      <BalanceCard income={income} expense={expense} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <QuickInput onSuccess={loadData} />
          <TransactionList data={transactions} loading={loading} />
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm min-h-[200px] flex items-center justify-center text-ink-muted text-sm">
            Grafik Pengeluaran (Recharts) akan hadir di sini.
          </div>
        </div>
      </div>
    </div>
  );
}
