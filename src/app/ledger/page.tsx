'use client';

import { useEffect, useState, useMemo } from 'react';
import { fetchTransactions } from '@/lib/api';
import { getCategoryStyle } from '@/lib/category-emoji';
import { Wallet, TrendingUp, TrendingDown, CalendarDays } from 'lucide-react';

interface Transaction {
  id: string;
  amount: string;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  occurred_at: string;
}

interface GroupedLedger {
  monthKey: string; // "2026-11"
  monthLabel: string; // "November 2026"
  transactions: (Transaction & { runningBalance: number })[];
  totalIncome: number;
  totalExpense: number;
  endingBalance: number;
}

export default function LedgerPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions()
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Kalkulasi Running Balance & Grouping per Bulan
  const ledgerData = useMemo(() => {
    if (!transactions.length) return [];

    // Urutkan dari yang terlama ke terbaru untuk menghitung saldo
    const sorted = [...transactions].sort((a, b) => 
      new Date(a.occurred_at).getTime() - new Date(b.occurred_at).getTime()
    );

    let currentBalance = 0;
    const grouped: Record<string, GroupedLedger> = {};

    sorted.forEach(tx => {
      const date = new Date(tx.occurred_at);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
      
      const amount = parseFloat(tx.amount);
      if (tx.type === 'income') {
        currentBalance += amount;
      } else {
        currentBalance -= amount;
      }

      if (!grouped[monthKey]) {
        grouped[monthKey] = {
          monthKey,
          monthLabel,
          transactions: [],
          totalIncome: 0,
          totalExpense: 0,
          endingBalance: 0,
        };
      }

      grouped[monthKey].transactions.push({ ...tx, runningBalance: currentBalance });
      
      if (tx.type === 'income') grouped[monthKey].totalIncome += amount;
      else grouped[monthKey].totalExpense += amount;
      
      grouped[monthKey].endingBalance = currentBalance;
    });

    // Kembalikan dalam urutan bulan terbaru di atas
    return Object.values(grouped).sort((a, b) => b.monthKey.localeCompare(a.monthKey));
  }, [transactions]);

  if (loading) return <div className="p-8 text-center text-ink-muted">Memuat Buku Besar...</div>;

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Buku Besar (Ledger)</h1>
        <p className="text-sm text-ink-muted">Pantau arus kas dan saldo berjalan per bulan.</p>
      </div>

      {ledgerData.length === 0 ? (
        <div className="p-12 text-center text-ink-muted border border-card-border rounded-2xl bg-card">
          Belum ada data transaksi untuk ditampilkan.
        </div>
      ) : (
        <div className="space-y-8">
          {ledgerData.map((month) => (
            <div key={month.monthKey} className="rounded-2xl border border-card-border bg-card shadow-sm overflow-hidden">
              
              {/* Header Bulan */}
              <div className="flex flex-col md:flex-row md:items-center justify-between p-5 border-b border-card-border bg-surface/50 dark:bg-surface-border/10 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand/10 text-brand rounded-lg">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-bold text-foreground capitalize">{month.monthLabel}</h2>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-1.5 text-semantic-income">
                    <TrendingUp className="h-4 w-4" />
                    <span className="font-semibold tabular-nums">+ Rp {month.totalIncome.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-semantic-expense">
                    <TrendingDown className="h-4 w-4" />
                    <span className="font-semibold tabular-nums">- Rp {month.totalExpense.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-brand font-bold">
                    <Wallet className="h-4 w-4" />
                    <span className="tabular-nums">Rp {month.endingBalance.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* Tabel Transaksi */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs font-semibold uppercase text-ink-muted border-b border-card-border">
                    <tr>
                      <th className="px-5 py-3">Tanggal</th>
                      <th className="px-5 py-3">Keterangan</th>
                      <th className="px-5 py-3 text-right">Nominal</th>
                      <th className="px-5 py-3 text-right">Saldo Berjalan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-card-border">
                    {month.transactions.map((tx) => {
                      const style = getCategoryStyle(tx.category, tx.raw_text);
                      const isIncome = tx.type === 'income';
                      const date = new Date(tx.occurred_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });

                      return (
                        <tr key={tx.id} className="hover:bg-surface/30 dark:hover:bg-surface-border/10 transition-colors">
                          <td className="px-5 py-3 text-ink-muted whitespace-nowrap">{date}</td>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{style.emoji}</span>
                              <span className="font-medium text-ink truncate max-w-[150px] md:max-w-[300px]">
                                {tx.raw_text || style.label}
                              </span>
                            </div>
                          </td>
                          <td className={`px-5 py-3 text-right font-semibold tabular-nums whitespace-nowrap ${isIncome ? 'text-semantic-income' : 'text-semantic-expense'}`}>
                            {isIncome ? '+' : '-'} Rp {parseFloat(tx.amount).toLocaleString('id-ID')}
                          </td>
                          <td className="px-5 py-3 text-right font-bold text-foreground tabular-nums whitespace-nowrap">
                            Rp {tx.runningBalance.toLocaleString('id-ID')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
