'use client';

import { useEffect, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { fetchTransactions } from '@/lib/api';
import { CATEGORY_MAP } from '@/lib/category-emoji';
import { PieChart as PieIcon, BarChart3, AlertCircle } from 'lucide-react';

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
  id: string; amount: string; type: 'income' | 'expense'; category: string;
  raw_text: string; occurred_at: string;
}

const formatRupiah = (value: number | string | readonly (number | string)[] | undefined) => {
  if (Array.isArray(value)) return `Rp ${Number(value[0] ?? 0).toLocaleString('id-ID')}`;
  return `Rp ${Number(value ?? 0).toLocaleString('id-ID')}`;
};


const CHART_COLORS = ['#D97706', '#2563EB', '#DB2777', '#CA8A04', '#0D9488', '#9333EA', '#DC2626', '#0284C7', '#4F46E5', '#C026D3', '#059669', '#4B5563'];

// Tipe Custom Tooltip yang lolos Lint
interface TooltipPayload {
  name?: string; value?: number | string; color?: string;
  payload?: { color?: string; name?: string; };
}
interface CustomTooltipProps {
  active?: boolean; payload?: TooltipPayload[]; label?: string;
}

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
  const [chartType, setChartType] = useState<'expense' | 'income'>('expense');

  useEffect(() => {
    fetchTransactions()
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handler = () => {
      setLoading(true);
      fetchTransactions().then(setTransactions).catch(console.error).finally(() => setLoading(false));
    };
    window.addEventListener('ganakara:tx-created', handler);
    return () => window.removeEventListener('ganakara:tx-created', handler);
  }, []);

  // 1. Data Kategori (Bisa Expense / Income)
  const categoryData = useMemo(() => {
    const filtered = transactions.filter(t => t.type === chartType);
    const grouped: Record<string, number> = {};

    filtered.forEach(tx => {
      const mainCat = tx.category.split('.')[0] || 'other';
      const amount = parseFloat(tx.amount);
      grouped[mainCat] = (grouped[mainCat] || 0) + amount;
    });

    return Object.entries(grouped)
      .map(([key, value]) => {
        const meta = CATEGORY_MAP[key] || CATEGORY_MAP['other'];
        return { name: meta.label, value: value, color: meta.color };
      })
      .sort((a, b) => b.value - a.value);
  }, [transactions, chartType]);

  // 2. Arus Kas Bulanan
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

  if (loading) return <div className="p-12 text-center text-ink-muted animate-pulse">Memuat analitik...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Laporan & Analitik</h1>
        <p className="text-sm text-ink-muted">Visualisasi data keuanganmu untuk keputusan yang lebih baik.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pie Chart Card */}
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand/10 rounded-lg"><PieIcon className="h-5 w-5 text-brand" /></div>
              <h2 className="text-lg font-bold text-ink">Kategori</h2>
            </div>
            {/* Toggle Pemasukan / Pengeluaran */}
            <div className="flex bg-surface p-1 rounded-lg border border-card-border">
              <button onClick={() => setChartType('expense')} className={`px-3 py-1 text-xs font-medium rounded-md ${chartType === 'expense' ? 'bg-card text-semantic-expense shadow-sm' : 'text-ink-muted'}`}>Pengeluaran</button>
              <button onClick={() => setChartType('income')} className={`px-3 py-1 text-xs font-medium rounded-md ${chartType === 'income' ? 'bg-card text-semantic-income shadow-sm' : 'text-ink-muted'}`}>Pemasukan</button>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            {categoryData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-sm text-ink-muted">
                <AlertCircle className="h-8 w-8 mb-2 opacity-50" />
                Belum ada data {chartType === 'expense' ? 'pengeluaran' : 'pemasukan'}.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={4} dataKey="value" stroke="none">
                    {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />)}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="bottom" height={50} iconType="circle" formatter={(value) => <span className="text-sm text-ink-muted">{value}</span>} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Bar Chart Card */}
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-brand/10 rounded-lg"><BarChart3 className="h-5 w-5 text-brand" /></div>
            <h2 className="text-lg font-bold text-ink">Arus Kas (6 Bulan)</h2>
          </div>
          <div className="h-[300px] w-full">
            {monthlyData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-ink-muted">Belum ada data.</div>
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
    </div>
  );
}
