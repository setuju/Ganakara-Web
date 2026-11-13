'use client';

import { useEffect, useState } from 'react';
import { fetchTransactions } from '@/lib/api';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

interface Transaction {
  id: string;
  amount: string;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  source: string;
  occurred_at: string;
}

export function TransactionList() {
  const [data, setData] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center text-sm text-ink-muted py-4">Memuat transaksi...</div>;
  if (data.length === 0) return <div className="text-center text-sm text-ink-muted py-4">Belum ada transaksi.</div>;

  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Transaksi Terakhir</h3>
        <button className="text-xs font-medium text-brand hover:underline">Lihat Semua</button>
      </div>
      
      <div className="flex flex-col gap-2">
        {data.map((tx) => {
          const isIncome = tx.type === 'income';
          const amountNum = parseFloat(tx.amount);
          
          return (
            <div key={tx.id} className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm border border-surface-border">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${isIncome ? 'bg-semantic-income/10 text-semantic-income' : 'bg-surface text-ink-muted'}`}>
                  {isIncome ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{tx.raw_text || tx.category}</p>
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <span>{tx.category}</span>
                    <span>•</span>
                    <span className="uppercase">{tx.source}</span>
                  </div>
                </div>
              </div>
              <p className={`text-sm font-semibold tabular-nums ${isIncome ? 'text-semantic-income' : 'text-ink'}`}>
                {isIncome ? '+' : '-'} Rp {amountNum.toLocaleString('id-ID')}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
