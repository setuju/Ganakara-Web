'use client';

import { useEffect, useState, useMemo } from 'react';
import { toast } from 'sonner';
import { fetchTransactions, deleteTransaction } from '@/lib/api';
import { exportToCsv, exportToPdf } from '@/lib/export';
import { getCategoryStyle } from '@/lib/category-emoji';
import { cleanDescription, groupTransactionsByDate } from '@/lib/formatters';
import { Search, Filter, Edit2, Trash2, Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import { EditTransactionDialog } from '@/components/journal/EditTransactionDialog';
import { useTranslations } from 'next-intl';
import { useCurrency } from '@/components/providers/CurrencyProvider';

interface Transaction {
  id: string;
  amount: string;
  type: 'income' | 'expense';
  category: string;
  raw_text: string;
  source: string;
  occurred_at: string;
}

export default function JournalPage() {
  const { format } = useCurrency();
  const t = useTranslations('Journal');
  const tc = useTranslations('Common');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const loadData = () => {
    setLoading(true);
    fetchTransactions()
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const handler = () => loadData();
      window.addEventListener('ganakara:tx-created', handler);
      return () => window.removeEventListener('ganakara:tx-created', handler);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm(tc("confirmDelete"))) return;
    try {
      await deleteTransaction(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
    } catch {
      toast.error('Gagal menghapus transaksi');
    }
  };

  const filteredData = useMemo(() => {
    return transactions.filter(tx => {
      const matchType = filterType === 'all' || tx.type === filterType;
      const matchSearch = (tx.raw_text || '').toLowerCase().includes(search.toLowerCase()) ||
                          (tx.category || '').toLowerCase().includes(search.toLowerCase());
      return matchType && matchSearch;
    });
  }, [transactions, filterType, search]);

  const groupedData = useMemo(() => groupTransactionsByDate(filteredData), [filteredData]);

  const handleExportCsv = () => {
    if (filteredData.length === 0) { toast.error('Tidak ada transaksi untuk diexport'); return; }
    exportToCsv(filteredData, `ganakara-jurnal-${new Date().toISOString().slice(0,10)}.csv`);
    toast.success(`${filteredData.length} transaksi diexport ke CSV`);
  };

  const handleExportPdf = () => {
    if (filteredData.length === 0) { toast.error('Tidak ada transaksi untuk diexport'); return; }
    const filterLabel = filterType === 'all' ? 'Semua' : filterType === 'income' ? 'Pemasukan' : 'Pengeluaran';
    exportToPdf(
      filteredData,
      { title: 'Jurnal Transaksi', subtitle: `Filter: ${filterLabel} · ${filteredData.length} transaksi` },
      `ganakara-jurnal-${new Date().toISOString().slice(0,10)}.pdf`
    );
    toast.success(`${filteredData.length} transaksi diexport ke PDF`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-sm text-ink-muted">{t("subtitle")}</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <Button variant="secondary" onClick={handleExportCsv} disabled={loading || filteredData.length === 0}>
            <Download className="h-4 w-4 mr-1.5" /> CSV
          </Button>
          <Button variant="secondary" onClick={handleExportPdf} disabled={loading || filteredData.length === 0}>
            <FileText className="h-4 w-4 mr-1.5" /> PDF
          </Button>
          <Link href="/">
            <Button variant="secondary">{t("add")}</Button>
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-card-border bg-card shadow-sm overflow-hidden">
        {/* Toolbar: Search & Filter */}
        <div className="flex flex-col md:flex-row gap-3 p-4 border-b border-card-border bg-surface/50 dark:bg-surface-border/10">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              placeholder={t("search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-card-border bg-card py-2 pl-9 pr-4 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-ink-muted hidden md:block" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | 'income' | 'expense')}
              className="rounded-lg border border-card-border bg-card py-2 pl-3 pr-8 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            >
              <option value="all">{t("filterAll")}</option>
              <option value="income">{t("filterIncome")}</option>
              <option value="expense">{t("filterExpense")}</option>
            </select>
          </div>
        </div>

        {/* Grouped List */}
        <div>
          {loading ? (
            <div className="p-8 text-center text-sm text-ink-muted">Memuat data...</div>
          ) : filteredData.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center justify-center text-ink-muted">
              <div className="h-12 w-12 rounded-full bg-surface flex items-center justify-center mb-3 dark:bg-surface-border/20">
                <Search className="h-6 w-6" />
              </div>
              <p>{t("empty")}</p>
            </div>
          ) : (
            <div className="divide-y divide-card-border">
              {groupedData.map((group) => (
                <div key={group.dateKey}>
                  {/* Date Group Header */}
                  <div className="sticky top-0 z-10 bg-surface/90 dark:bg-surface-border/20 backdrop-blur-sm px-4 py-2 border-b border-card-border">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {group.dateLabel}
                    </h3>
                  </div>
                  {/* Group Items */}
                  <div className="divide-y divide-card-border/50">
                    {group.items.map((tx) => {
                      const style = getCategoryStyle(tx.category, tx.raw_text);
                      const isIncome = tx.type === 'income';
                      const desc = cleanDescription(tx.raw_text, style.label);

                      return (
                        <div key={tx.id} className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 px-4 py-3 hover:bg-surface/30 dark:hover:bg-surface-border/10 transition-colors">
                          {/* Main Info */}
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base" style={{ backgroundColor: style.bgColor }}>
                              {style.emoji}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-ink truncate">{desc}</p>
                              <div className="flex items-center gap-1.5 text-xs mt-0.5">
                                <span className="inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold" style={{ backgroundColor: style.bgColor, color: style.color }}>
                                  {style.label}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Amount & Actions (Mobile: row, Desktop: aligned right) */}
                          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pl-12 md:pl-0">
                            <p className={`text-sm font-semibold tabular-nums whitespace-nowrap ${isIncome ? 'text-semantic-income' : 'text-semantic-expense'}`}>
                              {isIncome ? '+' : '-'} {format(parseFloat(tx.amount))}
                            </p>
                            
                            <div className="flex items-center gap-1">
                              <button onClick={() => setEditingTx(tx)} className="p-1.5 text-ink-muted hover:text-brand rounded-md hover:bg-brand/10 transition" title="Edit">
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button onClick={() => handleDelete(tx.id)} className="p-1.5 text-ink-muted hover:text-semantic-expense rounded-md hover:bg-semantic-expense/10 transition" title="Hapus">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal Edit Transaksi */}
      <EditTransactionDialog
        isOpen={!!editingTx}
        onClose={() => setEditingTx(null)}
        onSuccess={loadData}
        transaction={editingTx}
      />
    </div>
  );
}
