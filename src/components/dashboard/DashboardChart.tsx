'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';

const AreaChart = dynamic(() => import('recharts').then(mod => mod.AreaChart), { ssr: false });
const Area = dynamic(() => import('recharts').then(mod => mod.Area), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });

interface Transaction {
  amount: string;
  type: 'income' | 'expense';
  occurred_at: string;
}

export function DashboardChart({ data }: { data: Transaction[] }) {
  const chartData = useMemo(() => {
    // Ambil 7 hari terakhir
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    const grouped: Record<string, { date: string, expense: number }> = {};
    last7Days.forEach(dateStr => {
      const d = new Date(dateStr);
      const label = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
      grouped[dateStr] = { date: label, expense: 0 };
    });

    data.forEach(tx => {
      const txDate = new Date(tx.occurred_at).toISOString().split('T')[0];
      if (grouped[txDate] && tx.type === 'expense') {
        grouped[txDate].expense += parseFloat(tx.amount);
      }
    });

    return Object.values(grouped);
  }, [data]);

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#64748B" tickLine={false} axisLine={false} />
          <Tooltip 
            formatter={(value) => `Rp ${Number(value).toLocaleString('id-ID')}`}
            labelStyle={{ color: '#0F172A' }}
            contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Area type="monotone" dataKey="expense" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
