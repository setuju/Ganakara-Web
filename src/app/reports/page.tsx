'use client';

import { useEffect, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { fetchTransactions } from '@/lib/api';
import { CATEGORY_MAP } from '@/lib/category-emoji';
import { PieChart as PieIcon, BarChart3, TrendingUp, AlertCircle } from 'lucide-react';

// Dynamic Import Recharts (Mencegah error SSR)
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

const formatRupiah = (value: number | string | readonly (number | string)[] | undefined) => {
  if (Array.isArray(value)) return `Rp ${Number(value[0] ?? 0).toLocaleString('id-ID')}`;
  return `Rp ${Number(value ?? 0).toLocaleString('id-ID')}`;
};

interface TooltipPayload {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: {
    color?: string;
    name?: string;
  };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

// Custom Tooltip untuk Recharts (Mendukung Dark Mode)
const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-card-border bg-card p-3 shadow-lg">
        <p className="mb-1 text-sm font-semibold text-ink">{label || payload[0].name}</p>
        <p className="text-sm font-medium" style={{ color: payload[0].payload?.color || payload[0].color || 'var(--foreground)' }}>
          {formatRupiah(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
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
          // Pastikan color diambil dari CATEGORY_MAP
          color: meta.color || '#4B5563', 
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

  if (loading) return (
    <div className="flex h-64 items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Laporan & Analitik</h1>
        <p className="text-sm text-ink-muted">Visualisasi data keuanganmu untuk keputusan yang lebih baik.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Pie Chart (Kategori) */}
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-brand/10 rounded-lg">
              <PieIcon className="h-5 w-5 text-brand" />
            </div>
            <h2 className="text-lg font-bold text-ink">Pengeluaran per Kategori</h2>
          </div>
          <div className="h-[320px] w-full">
            {categoryData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-sm text-ink-muted">
                <AlertCircle className="h-8 w-8 mb-2 opacity-50" />
                Belum ada data pengeluaran.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    verticalAlign="bottom" 
                    height={50} 
                    iconType="circle"
                    formatter={(value) => <span className="text-sm text-ink-muted">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Card 2: Bar Chart (Arus Kas) */}
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-brand/10 rounded-lg">
              <BarChart3 className="h-5 w-5 text-brand" />
            </div>
            <h2 className="text-lg font-bold text-ink">Arus Kas (6 Bulan)</h2>
          </div>
          <div className="h-[320px] w-full">
            {monthlyData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-sm text-ink-muted">
                <AlertCircle className="h-8 w-8 mb-2 opacity-50" />
                Belum ada data transaksi.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--ink-muted)' }} tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={(val) => `${val / 1000}k`} tick={{ fontSize: 12, fill: 'var(--ink-muted)' }} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--surface-border)', opacity: 0.2 }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" formatter={(value) => <span className="text-sm text-ink-muted">{value}</span>} />
                  <Bar dataKey="income" name="Pemasukan" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={50} />
                  <Bar dataKey="expense" name="Pengeluaran" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>

      {/* Card 3: Top Categories List (Bento Style) */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-brand/10 rounded-lg">
            <TrendingUp className="h-5 w-5 text-brand" />
          </div>
          <h2 className="text-lg font-bold text-ink">Top 5 Pengeluaran Terbesar</h2>
        </div>
        <div className="space-y-4">
          {categoryData.slice(0, 5).map((cat, i) => {
            const maxVal = categoryData[0]?.value || 1;
            const percent = Math.round((cat.value / maxVal) * 100);
            return (
              <div key={i} className="flex items-center gap-4">
                <div className="w-full">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-ink">{cat.name}</span>
                    <span className="font-semibold text-ink-muted">{formatRupiah(cat.value)}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-surface-border/50 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${percent}%`, backgroundColor: cat.color }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
