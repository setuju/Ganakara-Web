'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, ReferenceLine, Cell } from 'recharts';
import { useCurrency } from '@/components/providers/CurrencyProvider';

export function WaterfallChart({ data, title }: { data: { name: string; base: number; delta: number; cumulative: number }[]; title: string }) {
  const { format } = useCurrency();
  if (!data.length) return null;
  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm h-[350px] flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <XAxis dataKey="name" tick={{ fontSize: 10 }} />
          <YAxis tickFormatter={(v: any) => `${Number(v)/1000}k`} tick={{ fontSize: 10 }} />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)', borderRadius: '8px', color: 'var(--ink)' }}
            itemStyle={{ color: 'var(--ink)' }}
            formatter={(val: any) => format(Number(val || 0))} 
          />
          <ReferenceLine y={0} stroke="#000" />
          <Bar dataKey="base" stackId="a" fill="transparent" />
          <Bar dataKey="delta" name="Perubahan" stackId="a">
            {data.map((e, i) => <Cell key={i} fill={e.delta > 0 ? '#10B981' : '#EF4444'} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RunningAreaChart({ data, title }: { data: { name: string; balance: number }[]; title: string }) {
  const { format } = useCurrency();
  if (!data.length) return null;
  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm h-[350px] flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <XAxis dataKey="name" tick={{ fontSize: 10 }} />
          <YAxis tickFormatter={(v: any) => `${Number(v)/1000}k`} tick={{ fontSize: 10 }} />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)', borderRadius: '8px', color: 'var(--ink)' }}
            itemStyle={{ color: 'var(--ink)' }}
            formatter={(val: any) => format(Number(val || 0))} 
          />
          <ReferenceLine y={0} stroke="#EF4444" strokeDasharray="3 3" />
          <Area type="monotone" dataKey="balance" name="Saldo Berjalan" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
