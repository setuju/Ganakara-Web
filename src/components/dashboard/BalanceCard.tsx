'use client';

export function BalanceCard({ income, expense }: { income: number; expense: number }) {
  const balance = income - expense;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-blue-900 p-6 text-white shadow-lg">
      <div className="relative z-10">
        <p className="text-sm font-medium text-blue-100">Total Saldo</p>
        <h2 className="mt-2 text-4xl font-bold tabular-nums tracking-tight">
          Rp {balance.toLocaleString('id-ID')}
        </h2>
        
        <div className="mt-6 flex gap-6">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-blue-100">
              <span className="h-2 w-2 rounded-full bg-semantic-income"></span>
              Pemasukan
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-semantic-income">
              + Rp {income.toLocaleString('id-ID')}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-blue-100">
              <span className="h-2 w-2 rounded-full bg-semantic-expense"></span>
              Pengeluaran
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-red-300">
              - Rp {expense.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </div>
      
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"></div>
      <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-blue-400/20 blur-xl"></div>
    </div>
  );
}
