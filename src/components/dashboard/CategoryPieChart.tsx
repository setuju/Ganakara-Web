'use client';
import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { getCategoryStyle } from '@/lib/category-emoji';
import { useCurrency } from '@/components/providers/CurrencyProvider';

const PieChart = dynamic(() => import('recharts').then(mod => mod.PieChart), { ssr: false });
const Pie = dynamic(() => import('recharts').then(mod => mod.Pie), { ssr: false });
const Cell = dynamic(() => import('recharts').then(mod => mod.Cell), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });

interface Transaction {
  amount: string;
  type: 'income' | 'expense';
  category: string;
}

export function CategoryPieChart({ data }: { data: Transaction[] }) {
  const { format } = useCurrency();
  const chartData = useMemo(() => {
    const grouped: Record<string, number> = {};
    data.filter(t => t.type === 'expense').forEach(tx => {
      const mainCat = tx.category.split('.')[0];
      grouped[mainCat] = (grouped[mainCat] || 0) + parseFloat(tx.amount);
    });
    return Object.entries(grouped).map(([key, value]) => {
      const meta = getCategoryStyle(`${key}.dummy`);
      return { name: meta.label, value, color: meta.color };
    }).sort((a,b) => b.value - a.value);
  }, [data]);

  if (!chartData.length) return <div className="h-[250px] flex items-center justify-center text-sm text-ink-muted">Belum ada pengeluaran.</div>;

  return (
    <div className="h-[250px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={chartData} innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
            {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
          </Pie>
          <Tooltip 
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(val: any) => format(Number(val || 0))} 
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
