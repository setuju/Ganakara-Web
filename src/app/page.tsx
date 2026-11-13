'use client';

import { useEffect, useState } from 'react';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { QuickInput } from '@/components/dashboard/QuickInput';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { fetchTransactions } from '@/lib/api';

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
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    fetchTransactions()
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  // Hitung total income & expense
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);
    
  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col bg-surface pb-10">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white font-bold">
            G
          </div>
          <span className="text-lg font-bold tracking-tight text-ink">Ganakara</span>
        </div>
        <div className="h-8 w-8 overflow-hidden rounded-full bg-surface-border">
          <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Jack" alt="User" className="h-full w-full" />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col gap-5 px-4">
        <BalanceCard income={income} expense={expense} />
        {/* Kirim loadData agar UI otomatis refresh setelah input */}
        <QuickInput onSuccess={loadData} />
        <TransactionList data={transactions} loading={loading} />
      </div>
    </main>
  );
}
