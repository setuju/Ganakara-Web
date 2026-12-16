'use client';
import { useTranslations } from 'next-intl';

import { useEffect, useState, useMemo } from 'react';
import { fetchTransactions } from '@/lib/api';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { exportToPdf } from '@/lib/export';
import { getCategoryStyle } from '@/lib/category-emoji';
import { Wallet, TrendingUp, TrendingDown, ArrowUpDown, ArrowUp, ArrowDown, Filter, FileText } from 'lucide-react';
import { formatDateID } from '@/lib/date';
import { useCurrency } from '@/components/providers/CurrencyProvider';

interface Transaction {
  id: string; amount: string; type: 'income' | 'expense'; category: string;
  raw_text: string; occurred_at: string;
}

type SortKey = 'date' | 'description' | 'amount' | 'balance';
type SortDir = 'asc' | 'desc';
type TimeRange = 'all' | 'this_month' | 'last_month' | 'this_year' | 'last_year' | 'custom';

const SortIcon = ({
    column,
    activeKey,
    direction,
  }: {
    column: SortKey;
    activeKey: SortKey;
    direction: "asc" | "desc";
  }) => {
    if (activeKey !== column) return <ArrowUpDown className="ml-1 h-3 w-3 opacity-30" />;
    return direction === "asc"
      ? <ArrowUp className="ml-1 h-3 w-3 text-brand" />
      : <ArrowDown className="ml-1 h-3 w-3 text-brand" />;
  };

export default function LedgerPage() {
  const { format } = useCurrency();
  const t = useTranslations('Ledger');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter State
  const [timeRange, setTimeRange] = useState<TimeRange>('this_month');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Sort State
  const [sortConfig, setSortConfig] = useState<{ key: SortKey, direction: SortDir }>({
    key: 'date',
    direction: 'desc',
  });

  useEffect(() => {
    fetchTransactions().then(setTransactions).catch(console.error).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handler = () => {
      setLoading(true);
      fetchTransactions().then(setTransactions).catch(console.error).finally(() => setLoading(false));
    };
    window.addEventListener('ganakara:tx-created', handler);
    return () => window.removeEventListener('ganakara:tx-created', handler);
  }, []);

  // 1. Hitung Running Balance Secara Kronologis
  const chronologicalData = useMemo(() => {
    const sortedAsc = [...transactions].sort((a, b) => 
      new Date(a.occurred_at).getTime() - new Date(b.occurred_at).getTime()
    );
    return sortedAsc.reduce<Array<typeof sortedAsc[number] & { runningBalance: number }>>((acc, tx) => {
      const prev = acc.length > 0 ? acc[acc.length - 1].runningBalance : 0;
      const amount = parseFloat(tx.amount);
      const runningBalance = tx.type === "income" ? prev + amount : prev - amount;
      acc.push({ ...tx, runningBalance });
      return acc;
    }, []);
  }, [transactions]);

  // 2. Terapkan Filter Waktu
  const filteredData = useMemo(() => {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();

    return chronologicalData.filter(tx => {
      const d = new Date(tx.occurred_at);
      if (timeRange === 'all') return true;
      if (timeRange === 'this_month') return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
      if (timeRange === 'last_month') {
        const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
        const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;
        return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
      }
      if (timeRange === 'this_year') return d.getFullYear() === thisYear;
      if (timeRange === 'last_year') return d.getFullYear() === thisYear - 1;
      if (timeRange === 'custom') {
        if (!startDate || !endDate) return true;
        return d >= new Date(startDate) && d <= new Date(new Date(endDate).setHours(23, 59, 59));
      }
      return true;
    });
  }, [chronologicalData, timeRange, startDate, endDate]);

  // 3. Terapkan Sorting (Asc/Desc)
  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      let valA: string | number;
      let valB: string | number;

      if (sortConfig.key === 'date') {
        valA = new Date(a.occurred_at).getTime();
        valB = new Date(b.occurred_at).getTime();
      } else if (sortConfig.key === 'amount') {
        valA = parseFloat(a.amount);
        valB = parseFloat(b.amount);
      } else if (sortConfig.key === 'balance') {
        valA = a.runningBalance;
        valB = b.runningBalance;
      } else {
        valA = (a.raw_text || '').toLowerCase();
        valB = (b.raw_text || '').toLowerCase();
      }

      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  // 4. Hitung Summary (Total Income/Expense untuk filter saat ini)
  const summary = useMemo(() => {
    return filteredData.reduce((acc, tx) => {
      if (tx.type === 'income') acc.income += parseFloat(tx.amount);
      else acc.expense += parseFloat(tx.amount);
      return acc;
    }, { income: 0, expense: 0 });
  }, [filteredData]);

  const requestSort = (key: SortKey) => {
    let direction: SortDir = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const handleExportPdf = () => {
    if (sortedData.length === 0) { toast.error('Tidak ada transaksi untuk diexport'); return; }
    const label: Record<TimeRange, string> = {
      all: 'Semua Waktu',
      this_month: 'Bulan Ini',
      last_month: 'Bulan Lalu',
      this_year: 'Tahun Ini',
      last_year: 'Tahun Lalu',
      custom: startDate && endDate ? `${startDate} s/d ${endDate}` : 'Custom',
    };
    exportToPdf(
      sortedData,
      { title: 'Buku Besar (Ledger)', subtitle: `Periode: ${label[timeRange]} · ${sortedData.length} transaksi`, includeRunningBalance: true },
      `ganakara-ledger-${new Date().toISOString().slice(0,10)}.pdf`
    );
    toast.success(`${sortedData.length} transaksi diexport ke PDF`);
  };


  if (loading) return <div className="p-8 text-center text-ink-muted animate-pulse">Memuat Buku Besar...</div>;

  return (
    <div className="space-y-6 pb-10">
      {/* Header & Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-sm text-ink-muted">{t("subtitle")}</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as TimeRange)}
              className="w-full sm:w-auto rounded-lg border border-card-border bg-card py-2 pl-9 pr-8 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            >
              <option value="all">{t("timeAll")}</option>
              <option value="this_month">{t("timeThisMonth")}</option>
              <option value="last_month">{t("timeLastMonth")}</option>
              <option value="this_year">{t("timeThisYear")}</option>
              <option value="last_year">{t("timeLastYear")}</option>
              <option value="custom">{t("timeCustom")}</option>
            </select>
          </div>

          {timeRange === 'custom' && (
            <div className="flex items-center gap-2">
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="rounded-lg border border-card-border bg-card px-2 py-2 text-sm" />
              <span className="text-ink-muted">-</span>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="rounded-lg border border-card-border bg-card px-2 py-2 text-sm" />
            </div>
          )}
                <Button type="button" variant="secondary" onClick={handleExportPdf} disabled={loading || sortedData.length === 0}>
                  <FileText className="h-4 w-4 mr-1.5" /> Export PDF
                </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2">
            <TrendingUp className="h-4 w-4 text-semantic-income" /><p className="text-sm font-medium">{t("totalIncome")}</p>
          </div>
          <h3 className="text-2xl font-bold tabular-nums text-semantic-income">+ {format(summary.income)}</h3>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2">
            <TrendingDown className="h-4 w-4 text-semantic-expense" /><p className="text-sm font-medium">{t("totalExpense")}</p>
          </div>
          <h3 className="text-2xl font-bold tabular-nums text-semantic-expense">- {format(summary.expense)}</h3>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm bg-gradient-to-br from-brand/5 to-transparent">
          <div className="flex items-center gap-2 text-ink-muted mb-2">
            <Wallet className="h-4 w-4 text-brand" /><p className="text-sm font-medium">{t("endingBalance")}</p>
          </div>
          <h3 className="text-2xl font-bold tabular-nums text-brand">{format(summary.income - summary.expense)}</h3>
        </div>
      </div>

      {/* Data Table */}
      <div className="rounded-2xl border border-card-border bg-card shadow-sm overflow-hidden">
        {sortedData.length === 0 ? (
          <div className="p-12 text-center text-ink-muted">{t("empty")}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs font-semibold uppercase text-ink-muted border-b border-card-border bg-surface/30 dark:bg-surface-border/10 select-none">
                <tr>
                  <th className="px-5 py-4 cursor-pointer hover:text-ink transition-colors" onClick={() => requestSort('date')}>
                    <div className="flex items-center">Tanggal <SortIcon column="date" activeKey={sortConfig.key} direction={sortConfig.direction} /></div>
                  </th>
                  <th className="px-5 py-4 cursor-pointer hover:text-ink transition-colors" onClick={() => requestSort('description')}>
                    <div className="flex items-center">{t("tableDesc")} <SortIcon column="description" activeKey={sortConfig.key} direction={sortConfig.direction} /></div>
                  </th>
                  <th className="px-5 py-4 cursor-pointer hover:text-ink transition-colors text-right" onClick={() => requestSort('amount')}>
                    <div className="flex items-center justify-end">Nominal <SortIcon column="amount" activeKey={sortConfig.key} direction={sortConfig.direction} /></div>
                  </th>
                  <th className="px-5 py-4 cursor-pointer hover:text-ink transition-colors text-right" onClick={() => requestSort('balance')}>
                    <div className="flex items-center justify-end">{t("tableBalance")} <SortIcon column="balance" activeKey={sortConfig.key} direction={sortConfig.direction} /></div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {sortedData.map((tx) => {
                  const style = getCategoryStyle(tx.category, tx.raw_text);
                  const isIncome = tx.type === 'income';
                  const date = formatDateID(tx.occurred_at, { day: '2-digit', month: 'short', year: 'numeric' });
                  return (
                    <tr key={tx.id} className="hover:bg-surface/30 dark:hover:bg-surface-border/10 transition-colors">
                      <td className="px-5 py-3 text-ink-muted whitespace-nowrap">{date}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{style.emoji}</span>
                          <span className="font-medium text-ink truncate max-w-[150px] md:max-w-[300px]">{tx.raw_text || style.label}</span>
                        </div>
                      </td>
                      <td className={`px-5 py-3 text-right font-semibold tabular-nums whitespace-nowrap ${isIncome ? 'text-semantic-income' : 'text-semantic-expense'}`}>
                        {isIncome ? '+' : '-'} {format(parseFloat(tx.amount))}
                      </td>
                      <td className="px-5 py-3 text-right font-bold text-foreground tabular-nums whitespace-nowrap">
                        {format(tx.runningBalance)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
