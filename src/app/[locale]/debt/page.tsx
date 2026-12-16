'use client';
import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { fetchDebts, createDebt, payDebt } from '@/lib/api';
import { formatCurrency } from '@/lib/currency';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { HandCoins, ArrowUpRight, ArrowDownRight, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { formatDate } from '@/lib/date';

interface DebtItem {
  id: string;
  type: 'receivable' | 'liability';
  counterparty: string;
  principal: string;
  down_payment: string;
  admin_fee: string;
  interest_rate: string;
  tenor_value: number;
  tenor_unit: string;
  start_date: string;
  due_date: string | null;
  status: 'active' | 'paid';
}

export default function DebtPage() {
  const t = useTranslations('Debt');
  const locale = useLocale();
  const { currency } = useCurrency();
  
  const [debts, setDebts] = useState<DebtItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const res = await fetch("/api/debts");
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) setDebts(json);
        else if (Array.isArray(json?.debts)) setDebts(json.debts);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const [activeTab, setActiveTab] = useState<'receivable'|'liability'>('receivable');

  const [counterparty, setCounterparty] = useState('');
  const [principal, setPrincipal] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [adminFee, setAdminFee] = useState('');
  const [interest, setInterest] = useState('0');
  const [tenorValue, setTenorValue] = useState('1');
  const [tenorUnit, setTenorUnit] = useState('months');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [sync, setSync] = useState(false);

  useEffect(() => {
    let active = true;
    fetchDebts()
      .then((data) => { if (active) setDebts(data); })
      .catch(console.error)
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createDebt({
        type: activeTab, 
        counterparty, 
        principal: parseFloat(principal) || 0,
        downPayment: parseFloat(downPayment) || 0,
        adminFee: parseFloat(adminFee) || 0,
        interestRate: parseFloat(interest) || 0, 
        tenorValue: parseInt(tenorValue) || 1,
        tenorUnit,
        startDate, 
        dueDate: dueDate || undefined, 
        syncWithLedger: sync
      });
      toast.success('Data berhasil dicatat');
      setCounterparty(''); setPrincipal(''); setDownPayment(''); setAdminFee(''); setInterest('0'); setDueDate(''); setSync(false);
      loadData();
    } catch (err: unknown) { toast.error(err instanceof Error ? err.message : 'Gagal mencatat data'); }
  };

  const handlePay = async (id: string) => {
    if (!confirm('Tandai lunas? (Jika disinkronkan, pembukuan akan disesuaikan)')) return;
    try {
      await payDebt(id); 
      toast.success('Berhasil ditandai lunas');
      loadData();
    } catch (err: unknown) { toast.error(err instanceof Error ? err.message : 'Gagal melunasi'); }
  };

  const filtered = debts.filter(d => d.type === activeTab);

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-sm text-ink-muted">{t('subtitle')}</p>
      </div>

      <div className="flex gap-4 mb-4 border-b border-card-border overflow-x-auto">
        <button onClick={()=>setActiveTab('receivable')} className={`pb-2 px-1 font-semibold text-sm whitespace-nowrap ${activeTab==='receivable'?'border-b-2 border-brand text-brand':'text-ink-muted'}`}>
          <ArrowUpRight className="inline h-4 w-4 mr-1"/>{t('receivable')}
        </button>
        <button onClick={()=>setActiveTab('liability')} className={`pb-2 px-1 font-semibold text-sm whitespace-nowrap ${activeTab==='liability'?'border-b-2 border-brand text-brand':'text-ink-muted'}`}>
          <ArrowDownRight className="inline h-4 w-4 mr-1"/>{t('liability')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-1 rounded-2xl border border-card-border bg-card p-5 shadow-sm h-fit">
          <h2 className="text-lg font-bold mb-4">{t('add')}</h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-ink-muted">{t('counterparty')}</label>
              <input required value={counterparty} onChange={e=>setCounterparty(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" placeholder="Budi / Pinjol X" />
            </div>
            <div>
              <label className="text-sm font-medium text-ink-muted">{t('principal')}</label>
              <input required type="number" value={principal} onChange={e=>setPrincipal(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" placeholder="500000" />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">Uang Muka (DP)</label>
                <input type="number" value={downPayment} onChange={e=>setDownPayment(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" placeholder="0" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">Biaya Admin</label>
                <input type="number" value={adminFee} onChange={e=>setAdminFee(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" placeholder="0" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-ink-muted">{t('interest')}</label>
              <input type="number" value={interest} onChange={e=>setInterest(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">Tenor</label>
                <input required type="number" min="1" value={tenorValue} onChange={e=>setTenorValue(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">&nbsp;</label>
                <select value={tenorUnit} onChange={e=>setTenorUnit(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink">
                  <option value="days">Hari</option>
                  <option value="weeks">Minggu</option>
                  <option value="months">Bulan</option>
                  <option value="years">Tahun</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">{t('startDate')}</label>
                <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-ink-muted">{t('dueDate')}</label>
                <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="w-full mt-1 rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={sync} onChange={e=>setSync(e.target.checked)} id="syncDebt" className="h-4 w-4"/>
              <label htmlFor="syncDebt" className="text-sm text-ink">{t('sync')}</label>
            </div>
            <button type="submit" className="w-full bg-brand text-white py-2 rounded-lg font-medium hover:bg-brand-hover flex justify-center items-center gap-2">
              <HandCoins className="h-4 w-4" /> {t('add')}
            </button>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? <p className="text-sm text-ink-muted">Memuat...</p> : filtered.length === 0 ? (
            <div className="p-12 text-center border border-dashed rounded-2xl text-ink-muted">{t('empty')}</div>
          ) : (
            filtered.map(d => {
              const principal = parseFloat(d.principal) || 0;
              const dp = parseFloat(d.down_payment) || 0;
              const admin = parseFloat(d.admin_fee) || 0;
              const rate = parseFloat(d.interest_rate) || 0;
              
              const baseAmount = principal + admin - dp;
              const totalWithInterest = baseAmount * (1 + rate / 100);
              const perPeriod = totalWithInterest / (d.tenor_value || 1);

              return (
                <div key={d.id} className={`rounded-2xl border border-card-border bg-card p-5 shadow-sm ${d.status==='paid'?'opacity-60 bg-surface/50':''}`}>
                  <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-ink flex items-center gap-2">
                        {d.status === 'paid' && <CheckCircle2 className="h-5 w-5 text-semantic-income" />}
                        {d.counterparty}
                      </h3>
                      <p className="text-sm text-ink-muted mt-1">Pokok: <span className="font-semibold text-ink">{formatCurrency(principal, locale, currency)}</span></p>
                      {(dp > 0 || admin > 0) && (
                        <p className="text-xs text-ink-muted">DP: {formatCurrency(dp, locale, currency)} · Admin: {formatCurrency(admin, locale, currency)}</p>
                      )}
                      <p className="text-sm text-ink-muted">Bunga: {rate}%</p>
                      
                      <div className="mt-3 p-3 bg-brand/5 border border-brand/10 rounded-lg">
                        <p className="text-xs text-ink-muted mb-1">{t('totalPay')}:</p>
                        <p className="text-sm font-bold text-brand">{formatCurrency(totalWithInterest, locale, currency)}</p>
                        <p className="text-sm text-brand font-medium mt-1">
                          {t('installment')}: <span className="font-bold">{formatCurrency(perPeriod, locale, currency)}</span> {t('per')} {d.tenor_unit} ({d.tenor_value}x)
                        </p>
                      </div>
                      
                      <p className="text-sm text-ink-muted mt-3">Jatuh Tempo: {d.due_date ? formatDate(d.due_date, locale) : '-'}</p>
                    </div>
                    
                    <div className="flex flex-col items-end gap-3">
                      {d.status === 'active' ? (
                        <button onClick={() => handlePay(d.id)} className="bg-brand/10 text-brand px-4 py-2 rounded-lg font-semibold text-sm hover:bg-brand/20 transition-colors w-full md:w-auto">
                          {t('pay')}
                        </button>
                      ) : (
                        <span className="text-sm font-bold text-semantic-income bg-semantic-income/10 px-4 py-2 rounded-lg w-full text-center md:w-auto">LUNAS</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
