import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { getEmoji, getLabel } from '@/lib/category-emoji';

interface Transaction {
  id: string;
  amount: string;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  source: string;
  occurred_at: string;
}

export function TransactionList({ data, loading }: { data: Transaction[], loading: boolean }) {
  if (loading) return <div className="text-center text-sm text-ink-muted py-4">Memuat transaksi...</div>;
  if (data.length === 0) return <div className="text-center text-sm text-ink-muted py-4">Belum ada transaksi.</div>;

  return (
    <div className="mt-2">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Transaksi Terakhir</h3>
        <button className="text-xs font-medium text-brand hover:underline">Lihat Semua</button>
      </div>

      <div className="flex flex-col gap-2">
        {data.map((tx) => {
          const isIncome = tx.type === 'income';
          const amountNum = parseFloat(tx.amount);
          const date = new Date(tx.occurred_at);
          
          const dateStr = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' ' +
                          date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
                          
          const categoryLabel = getLabel(tx.category);
          const categoryEmoji = getEmoji(tx.category);

          return (
            <div key={tx.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 shadow-sm border border-surface-border">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${isIncome ? 'bg-semantic-income/10 text-semantic-income' : 'bg-semantic-expense/10 text-semantic-expense'}`}>
                  {isIncome ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">{tx.raw_text || categoryLabel}</p>
                  <div className="flex items-center gap-2 text-xs text-ink-muted mt-0.5">
                    <span className="font-semibold uppercase tracking-wider truncate flex items-center gap-1">
                      <span>{categoryEmoji}</span>
                      <span>{categoryLabel}</span>
                    </span>
                    <span>•</span>
                    <span className="whitespace-nowrap">{dateStr}</span>
                  </div>
                </div>
              </div>
              
              <p className={`text-sm font-semibold tabular-nums shrink-0 whitespace-nowrap ${isIncome ? 'text-semantic-income' : 'text-semantic-expense'}`}>
                {isIncome ? '+' : '-'} Rp {amountNum.toLocaleString('id-ID')}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
