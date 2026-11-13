const MOCK_DATA = [
  { id: 1, title: 'Beli Kopi Kenangan', amount: -45000, category: 'Food', date: 'Hari ini, 08:30', source: 'ocr' },
  { id: 2, title: 'Gaji Freelance', amount: 5000000, category: 'Income', date: 'Kemarin, 14:00', source: 'manual' },
  { id: 3, title: 'Bensin Shell', amount: -150000, category: 'Transport', date: 'Kemarin, 09:15', source: 'text' },
];

export function TransactionList() {
  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Transaksi Terakhir</h3>
        <button className="text-xs font-medium text-brand hover:underline">Lihat Semua</button>
      </div>
      
      <div className="flex flex-col gap-2">
        {MOCK_DATA.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm border border-surface-border">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tx.amount > 0 ? 'bg-semantic-income/10 text-semantic-income' : 'bg-surface text-ink-muted'}`}>
                {tx.amount > 0 ? '↓' : '↑'}
              </div>
              <div>
                <p className="text-sm font-medium text-ink">{tx.title}</p>
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <span>{tx.category}</span>
                  <span>•</span>
                  <span>{tx.date}</span>
                </div>
              </div>
            </div>
            <p className={`text-sm font-semibold tabular-nums ${tx.amount > 0 ? 'text-semantic-income' : 'text-ink'}`}>
              {tx.amount > 0 ? '+' : ''} Rp {Math.abs(tx.amount).toLocaleString('id-ID')}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
