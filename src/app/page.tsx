'use client';

import { useEffect, useState } from 'react';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { QuickInput } from '@/components/dashboard/QuickInput';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { DashboardChart } from '@/components/dashboard/DashboardChart';
import { fetchTransactions } from '@/lib/api';
import { Sparkles } from 'lucide-react';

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

  useEffect(() => {
    const handler = () => loadData();
    window.addEventListener('ganakara:tx-created', handler);
    return () => window.removeEventListener('ganakara:tx-created', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + parseFloat(t.amount), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-ink-muted">Selamat datang kembali, Jack. Berikut ringkasan keuanganmu.</p>
      </div>

      {/* Ringkasan Kartu (Grid 3) */}
      <BalanceCard income={income} expense={expense} />
      
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Kolom Kiri (Lebar) */}
        <div className="lg:col-span-2 space-y-6">
          <QuickInput onSuccess={loadData} />
          <TransactionList data={transactions} loading={loading} />
        </div>

        {/* Kolom Kanan (Sempit) */}
        <div className="space-y-6">
          {/* Card Chart */}
          <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-ink">Pengeluaran 7 Hari</h3>
            </div>
            {loading ? (
              <div className="h-[200px] w-full animate-pulse bg-surface-border/20 rounded-lg" />
            ) : (
              <DashboardChart data={transactions} />
            )}
          </div>

          {/* Card AI Insight */}
          <div className="rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/10 to-transparent p-5 shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -top-4 h-20 w-20 bg-brand/10 blur-xl rounded-full" />
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-5 w-5 text-brand" />
              <h3 className="text-sm font-semibold text-ink">AI Insight</h3>
            </div>
            <p className="text-sm text-ink-muted leading-relaxed">
              Pengeluaran terbesarmu minggu ini ada di kategori <span className="font-semibold text-ink">Makanan</span>. Coba tekan tombol chat di pojok kanan bawah untuk bertanya pada Asisten AI tentang cara menghemat pengeluaranmu.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
