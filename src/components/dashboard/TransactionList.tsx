import { getCategoryStyle } from '@/lib/category-emoji';

interface Transaction {
  id: string;
  amount: string;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  source: string;
  occurred_at: string;
}

export function TransactionList({ data, loading }: { data: Transaction[]; loading: boolean }) {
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
          const style = getCategoryStyle(tx.category, tx.raw_text);

          return (
            <div
              key={tx.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 shadow-sm border border-surface-border"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Avatar: category emoji + direction badge */}
                <div
                  className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg"
                  style={{ backgroundColor: style.bgColor }}
                  title={style.label}
                >
                  <span aria-hidden="true">{style.emoji}</span>
                  <span
                    className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] leading-none shadow-sm"
                    aria-label={isIncome ? 'Pemasukan' : 'Pengeluaran'}
                  >
                    {isIncome ? '↙️' : '↗️'}
                  </span>
                </div>

                {/* Description + category label + date */}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">
                    {tx.raw_text || style.label}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted mt-0.5">
                    <span className="font-medium truncate" style={{ color: style.color }}>
                      {style.label}
                    </span>
                    <span>•</span>
                    <span className="whitespace-nowrap">{dateStr}</span>
                  </div>
                </div>
              </div>

              {/* Nominal (color-coded) */}
              <p
                className={`text-sm font-semibold tabular-nums shrink-0 whitespace-nowrap ${
                  isIncome ? 'text-semantic-income' : 'text-semantic-expense'
                }`}
              >
                {isIncome ? '+' : '-'} Rp {amountNum.toLocaleString('id-ID')}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
