'use client';
import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { useLocale } from 'next-intl';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { formatCurrency } from '@/lib/currency';
import { formatDate } from '@/lib/date';

const BarChart = dynamic(() => import('recharts').then(mod => mod.BarChart), { ssr: false });
const Bar = dynamic(() => import('recharts').then(mod => mod.Bar), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const Legend = dynamic(() => import('recharts').then(mod => mod.Legend), { ssr: false });

interface Transaction {
  amount: string;
  type: 'income' | 'expense';
  occurred_at: string;
}

interface TooltipPayload {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

export function DashboardChart({ data }: { data: Transaction[] }) {
  const locale = useLocale();
  const { currency } = useCurrency();

  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    const grouped: Record<string, { date: string, income: number, expense: number }> = {};
    last7Days.forEach(dateStr => {
      const d = new Date(dateStr);
      const label = formatDate(d, locale, { weekday: 'short' });
      grouped[dateStr] = { date: label, income: 0, expense: 0 };
    });

    data.forEach(tx => {
      const txDate = new Date(tx.occurred_at).toISOString().split('T')[0];
      if (grouped[txDate]) {
        if (tx.type === 'income') grouped[txDate].income += parseFloat(tx.amount);
        else grouped[txDate].expense += parseFloat(tx.amount);
      }
    });

    return Object.values(grouped);
  }, [data, locale]);

  const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-card-border bg-card p-3 shadow-lg text-sm">
          <p className="font-bold mb-2">{label}</p>
          {payload.map((p: TooltipPayload) => (
            <p key={p.name} style={{ color: p.color }} className="font-medium">
              {p.name}: {formatCurrency(p.value, locale, currency)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[250px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={(val) => `${val / 1000}k`} tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--surface)', opacity: 0.4 }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="income" name="Income" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={30} />
          <Bar dataKey="expense" name="Expense" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
