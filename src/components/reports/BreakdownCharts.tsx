'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PieChart, Pie, Cell, Tooltip, Treemap, ResponsiveContainer } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export function DonutChart({ data, title }: { data: { name: string; value: number }[]; title: string }) {
  if (!data.length) return null;
  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm h-[350px] flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value">
            {data.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
          </Pie>
          <Tooltip formatter={(val: any) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(val || 0))} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TreemapChart({ data, title }: { data: { name: string; size: number }[]; title: string }) {
  if (!data.length) return null;
  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm h-[350px] flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <Treemap data={data} dataKey="size" aspectRatio={4 / 3} stroke="#fff" fill="#3B82F6" />
      </ResponsiveContainer>
    </div>
  );
}

export function SunburstChart({ categories, items, title }: { categories: { name: string; value: number }[]; items: Record<string, { name: string; value: number }[]>; title: string }) {
  if (!categories.length) return null;
  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm h-[350px] flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={categories} dataKey="value" cx="50%" cy="50%" outerRadius={80} fill="#8884d8">
            {categories.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          {categories.map((cat, i) => (
            <Pie key={cat.name} data={items[cat.name] || []} dataKey="value" cx="50%" cy="50%" innerRadius={85} outerRadius={110} fill={COLORS[i % COLORS.length]} fillOpacity={0.6}>
              {(items[cat.name] || []).map((_, j) => <Cell key={`${i}-${j}`} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
          ))}
          <Tooltip formatter={(val: any) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(val || 0))} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
