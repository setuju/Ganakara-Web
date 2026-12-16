'use client';
import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { fetchBudgets, createBudget, deleteBudget } from '@/lib/api';
import { formatCurrency } from '@/lib/currency';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { Target, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

interface BudgetItem {
  id: string;
  name: string;
  target_amount: string;
  timeframe_value: number;
  timeframe_unit: string;
  sync_with_ledger: boolean;
  created_at: string;
}

export default function BudgetingPage() {
  const t = useTranslations('Budget');
  const locale = useLocale();
  const { currency } = useCurrency();
  
  const [budgets, setBudgets] = useState<BudgetItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const res = await fetch("/api/budgets");
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) setBudgets(json);
        else if (Array.isArray(json?.budgets)) setBudgets(json.budgets);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const [nowMs, setNowMs] = useState(() => 0);
  
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [timeValue, setTimeValue] = useState('1');
  const [timeUnit, setTimeUnit] = useState('months');
  const [sync, setSync] = useState(false);

  useEffect(() => {
    let active = true;
    fetchBudgets()
      .then((data) => { if (active) setBudgets(data); })
      .catch(console.error)
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setNowMs(() => Date.now()), 0);
    return () => clearTimeout(t);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createBudget({
        name, targetAmount: parseFloat(target), timeframeValue: parseInt(timeValue),
        timeframeUnit: timeUnit, syncWithLedger: sync
      });
      toast.success('Target berhasil ditambahkan');
      setName(''); setTarget(''); setSync(false);
      loadData();
    } catch (err: unknown) { toast.error(err instanceof Error ? err.message : 'Gagal menambahkan target'); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus target ini? (Jika disinkronkan, saldo akan dikembalikan)')) return;
    try {
      await deleteBudget(id); 
      toast.success('Target dihapus');
      loadData();
    } catch (err: unknown) { toast.error(err instanceof Error ? err.message : 'Gagal menghapus'); }
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-sm text-ink-muted">{t('subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-1 rounded-2xl border border-card-border bg-card p-5 shadow-sm h-fit">
          <h2 className="text-lg font-bold mb-4">{t('add')}</h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-ink-muted">{t('name')}</label>
              <input required value={name} onChange={e=>setName(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" placeholder="Beli Laptop" />
            </div>
            <div>
              <label className="text-sm font-medium text-ink-muted">{t('target')}</label>
              <input required type="number" value={target} onChange={e=>setTarget(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" placeholder="15000000" />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">{t('timeframe')}</label>
                <input required type="number" min="1" value={timeValue} onChange={e=>setTimeValue(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">&nbsp;</label>
                <select value={timeUnit} onChange={e=>setTimeUnit(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink">
                  <option value="days">{t('days')}</option>
                  <option value="weeks">{t('weeks')}</option>
                  <option value="months">{t('months')}</option>
                  <option value="years">{t('years')}</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={sync} onChange={e=>setSync(e.target.checked)} id="sync" className="h-4 w-4"/>
              <label htmlFor="sync" className="text-sm text-ink">{t('sync')}</label>
            </div>
            <button type="submit" className="w-full bg-brand text-white py-2 rounded-lg font-medium hover:bg-brand-hover flex justify-center items-center gap-2">
              <Plus className="h-4 w-4" /> {t('add')}
            </button>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? <p className="text-sm text-ink-muted">Memuat...</p> : budgets.length === 0 ? (
            <div className="p-12 text-center border border-dashed rounded-2xl text-ink-muted">{t('empty')}</div>
          ) : (
            budgets.map(b => {
              const targetAmount = parseFloat(b.target_amount);
              const perPeriod = targetAmount / b.timeframe_value;
              
              // Time progress
              const created = new Date(b.created_at).getTime();
              const totalMs = b.timeframe_value * (b.timeframe_unit === 'years' ? 31536000000 : b.timeframe_unit === 'months' ? 2592000000 : b.timeframe_unit === 'weeks' ? 604800000 : 86400000);
              const elapsed = nowMs - created;
              const progress = Math.min((elapsed / totalMs) * 100, 100);

              return (
                <div key={b.id} className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
                  <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-ink flex items-center gap-2"><Target className="h-5 w-5 text-brand" />{b.name}</h3>
                      <p className="text-sm text-ink-muted mt-1">Target: <span className="font-semibold text-ink">{formatCurrency(targetAmount, locale, currency)}</span> ({b.timeframe_value} {t(b.timeframe_unit)})</p>
                      <p className="text-sm font-medium text-brand mt-1">
                        {t('savingsNeeded')} {formatCurrency(perPeriod, locale, currency)} {t('period')} {t(b.timeframe_unit).toLowerCase()}
                      </p>
                      {/* Progress Bar */}
                      <div className="mt-4">
                        <div className="flex justify-between text-xs text-ink-muted mb-1">
                          <span>Progress Waktu</span>
                          <span>{progress.toFixed(0)}%</span>
                        </div>
                        <div className="h-2 w-full bg-surface-border/50 rounded-full overflow-hidden">
                          <div className="h-full bg-brand" style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    </div>
                    <button onClick={() => handleDelete(b.id)} className="text-ink-muted hover:text-semantic-expense p-2 self-start"><Trash2 className="h-5 w-5" /></button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  );
}
