'use client';

import { useEffect, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { fetchTransactions } from '@/lib/api';
import { CATEGORY_MAP } from '@/lib/category-emoji';
import { PieChart as PieIcon, BarChart3 } from 'lucide-react';

// Dynamic Import Recharts (Mencegah error SSR di Vercel)
const PieChart = dynamic(() => import('recharts').then(mod => mod.PieChart), { ssr: false });
const Pie = dynamic(() => import('recharts').then(mod => mod.Pie), { ssr: false });
const Cell = dynamic(() => import('recharts').then(mod => mod.Cell), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const Legend = dynamic(() => import('recharts').then(mod => mod.Legend), { ssr: false });

const BarChart = dynamic(() => import('recharts').then(mod => mod.BarChart), { ssr: false });
const Bar = dynamic(() => import('recharts').then(mod => mod.Bar), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });

interface Transaction {
  id: string;
  amount: string;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  occurred_at: string;
}

// Helper formatter yang aman dari tipe `any`
const formatRupiah = (value: number | string | readonly (number | string)[] | undefined) => {
  if (Array.isArray(value)) {
    return `Rp ${Number(value[0] ?? 0).toLocaleString('id-ID')}`;
  }
  return `Rp ${Number(value ?? 0).toLocaleString('id-ID')}`;
};

export default function ReportsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions()
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // 1. Data Pengeluaran per Kategori (Pie Chart)
  const categoryData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const grouped: Record<string, number> = {};

    expenses.forEach(tx => {
      const mainCat = tx.category.split('.')[0] || 'other';
      const amount = parseFloat(tx.amount);
      grouped[mainCat] = (grouped[mainCat] || 0) + amount;
    });

    return Object.entries(grouped)
      .map(([key, value]) => {
        const meta = CATEGORY_MAP[key] || CATEGORY_MAP['other'];
        return {
          name: meta.label,
          value: value,
          color: meta.color,
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // 2. Data Arus Kas Bulanan (Bar Chart)
  const monthlyData = useMemo(() => {
    const grouped: Record<string, { month: string, income: number, expense: number }> = {};

    const sorted = [...transactions].sort((a, b) => new Date(a.occurred_at).getTime() - new Date(b.occurred_at).getTime());

    sorted.forEach(tx => {
      const d = new Date(tx.occurred_at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
      const amount = parseFloat(tx.amount);

      if (!grouped[key]) grouped[key] = { month: label, income: 0, expense: 0 };
      
      if (tx.type === 'income') grouped[key].income += amount;
      else grouped[key].expense += amount;
    });

    return Object.values(grouped).slice(-6);
  }, [transactions]);

  if (loading) return <div className="p-8 text-center text-ink-muted">Memuat Laporan...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Laporan & Analitik</h1>
        <p className="text-sm text-ink-muted">Visualisasi data keuanganmu untuk keputusan yang lebih baik.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pie Chart: Pengeluaran per Kategori */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <PieIcon className="h-5 w-5 text-brand" />
            <h2 className="text-lg font-bold">Pengeluaran per Kategori</h2>
          </div>
          <div className="h-[300px] w-full">
            {categoryData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-ink-muted">Belum ada data pengeluaran.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={formatRupiah}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Bar Chart: Arus Kas Bulanan */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="h-5 w-5 text-brand" />
            <h2 className="text-lg font-bold">Arus Kas (6 Bulan Terakhir)</h2>
          </div>
          <div className="h-[300px] w-full">
            {monthlyData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-ink-muted">Belum ada data transaksi.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748B" />
                  <YAxis tickFormatter={(val) => `${val / 1000}k`} tick={{ fontSize: 12 }} stroke="#64748B" />
                  <Tooltip 
                    formatter={formatRupiah}
                    cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Bar dataKey="income" name="Pemasukan" fill="#10B981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expense" name="Pengeluaran" fill="#EF4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
