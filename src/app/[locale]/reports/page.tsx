'use client';

import { useState, useMemo, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { fetchTransactions, fetchBudgets, fetchDebts } from '@/lib/api';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { formatCurrency } from '@/lib/currency';
import { SankeyDiagram } from '@/components/reports/SankeyChart';
import { DonutChart, TreemapChart, SunburstChart } from '@/components/reports/BreakdownCharts';
import { WaterfallChart, RunningAreaChart } from '@/components/reports/WaterfallArea';
import { ArrowUpRight, ArrowDownRight, Wallet, Percent, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatDateID } from '@/lib/date';

interface Transaction {
  id: string;
  amount: string;
  type: "income" | "expense";
  category: string;
  raw_text: string;
  occurred_at: string;
}
interface BudgetItem { id: string; name: string; target_amount: string; }
interface DebtItem { id: string; type: 'receivable' | 'liability'; counterparty: string; principal: string; status: string; }

export default function ReportsPage() {
  const t = useTranslations('Reports');
  const locale = useLocale();
  const { currency } = useCurrency();
  const [txs, setTxs] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<BudgetItem[]>([]);
  const [debts, setDebts] = useState<DebtItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = () => {
    setIsLoading(true);
    Promise.all([fetchTransactions(), fetchBudgets(), fetchDebts()])
      .then(([t, b, d]) => { setTxs(t); setBudgets(b); setDebts(d); })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
      const handler = () => loadData();
      window.addEventListener('ganakara:tx-created', handler);
      return () => window.removeEventListener('ganakara:tx-created', handler);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const { 
    totalIncome, totalExpense, net, savingsRate, 
    sankeyCombined, donutData, treemapData, sunburst, waterfallData, areaData 
  } = useMemo(() => {
    let inc = 0, exp = 0;
    const incomeSources: Record<string, number> = {};
    const expenseCats: Record<string, number> = {};
    const expenseItems: Record<string, {name: string, value: number}[]> = {};
    const sorted = [...txs].sort((a,b) => new Date(a.occurred_at).getTime() - new Date(b.occurred_at).getTime());

    let currentBal = 0;
    const wf: { name: string; base: number; delta: number; cumulative: number }[] = [];
    const ar: { name: string; balance: number }[] = [];

    sorted.forEach((tx, i) => {
      const amt = parseFloat(tx.amount);
      const prevBal = currentBal;
      
      // Human readable label
      const dateLabel = formatDateID(tx.occurred_at, { day: 'numeric', month: 'short' });
      const shortDesc = tx.raw_text ? tx.raw_text.substring(0, 10) + (tx.raw_text.length > 10 ? '...' : '') : `Tx${i+1}`;
      const label = `${shortDesc} (${dateLabel})`;

      if (tx.type === 'income') {
        inc += amt; currentBal += amt;
        incomeSources[tx.raw_text || 'Pemasukan Lain'] = (incomeSources[tx.raw_text || 'Pemasukan Lain'] || 0) + amt;
      } else {
        exp += amt; currentBal -= amt;
        const mainCat = tx.category.split('.')[0];
        expenseCats[mainCat] = (expenseCats[mainCat] || 0) + amt;
        if (!expenseItems[mainCat]) expenseItems[mainCat] = [];
        expenseItems[mainCat].push({ name: tx.raw_text || mainCat, value: amt });
      }
      wf.push({ name: label, base: tx.type === 'income' ? prevBal : currentBal, delta: tx.type === 'income' ? amt : -amt, cumulative: currentBal });
      ar.push({ name: label, balance: currentBal });
    });

    const netFlow = inc - exp;
    const savRate = inc > 0 ? (netFlow / inc) * 100 : 0;

    const nodes: { name: string }[] = [];
    const links: { source: number; target: number; value: number }[] = [];
    const nodeMap = new Map<string, number>();
    const addNode = (name: string) => { if (!nodeMap.has(name)) { nodeMap.set(name, nodes.length); nodes.push({ name }); } return nodeMap.get(name)!; };
    const addLink = (source: string, target: string, value: number) => { if (value > 0) links.push({ source: addNode(source), target: addNode(target), value }); };

    Object.entries(incomeSources).forEach(([src, val]) => addLink(src, t('kpi.income'), val));
    if (netFlow > 0) addLink(t('kpi.income'), t('kpi.surplus'), netFlow);
    if (exp > 0) addLink(t('kpi.income'), t('kpi.expense'), exp);
    Object.entries(expenseCats).forEach(([c, val]) => addLink(t('kpi.expense'), c, val));

    const dData = Object.keys(expenseCats).map(k => ({ name: k, value: expenseCats[k] }));

    return {
      totalIncome: inc, totalExpense: exp, net: netFlow, savingsRate: savRate,
      sankeyCombined: { nodes, links },
      donutData: dData, treemapData: dData.map(d => ({ name: d.name, size: d.value })),
      sunburst: { categories: dData, items: expenseItems },
      waterfallData: wf, areaData: ar
    };
  }, [txs, t]);

  if (isLoading) return <div className="p-12 text-center text-ink-muted animate-pulse">Memuat laporan...</div>;

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Header & Export */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-sm text-ink-muted">{t('subtitle')}</p>
        </div>
        <Button variant="secondary" onClick={() => window.print()}>
          <FileText className="h-4 w-4 mr-2" /> {t('exportPdf')}
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 print:grid-cols-4">
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2"><ArrowUpRight className="h-4 w-4 text-semantic-income" /><p className="text-sm font-medium">{t('kpi.income')}</p></div>
          <h3 className="text-2xl font-bold tabular-nums text-semantic-income">{formatCurrency(totalIncome, locale, currency)}</h3>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2"><ArrowDownRight className="h-4 w-4 text-semantic-expense" /><p className="text-sm font-medium">{t('kpi.expense')}</p></div>
          <h3 className="text-2xl font-bold tabular-nums text-semantic-expense">{formatCurrency(totalExpense, locale, currency)}</h3>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2"><Wallet className="h-4 w-4 text-brand" /><p className="text-sm font-medium">{t('kpi.net')}</p></div>
          <h3 className={`text-2xl font-bold tabular-nums ${net >= 0 ? 'text-semantic-income' : 'text-semantic-expense'}`}>
            {net >= 0 ? '+' : ''} {formatCurrency(net, locale, currency)}
          </h3>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2"><Percent className="h-4 w-4 text-ai" /><p className="text-sm font-medium">{t('kpi.savings')}</p></div>
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-bold tabular-nums">{savingsRate.toFixed(1)}%</h3>
            <div className="flex-1 h-2 bg-surface rounded-full overflow-hidden">
              <div className="h-full bg-ai" style={{ width: `${Math.min(savingsRate, 100)}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Budget & Debt Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Target Budgeting</h2>
          {budgets.length === 0 ? <p className="text-sm text-ink-muted">Belum ada target.</p> : (
            <div className="space-y-4">
              {budgets.map(b => (
                <div key={b.id} className="flex justify-between items-center border-b border-card-border pb-2 last:border-0">
                  <span className="font-medium text-ink">{b.name}</span>
                  <span className="font-bold text-brand">{formatCurrency(parseFloat(b.target_amount), locale, currency)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Utang & Piutang Aktif</h2>
          {debts.filter(d => d.status === 'active').length === 0 ? <p className="text-sm text-ink-muted">Tidak ada utang/piutang aktif.</p> : (
            <div className="space-y-4">
              {debts.filter(d => d.status === 'active').map(d => (
                <div key={d.id} className="flex justify-between items-center border-b border-card-border pb-2 last:border-0">
                  <div>
                    <span className="font-medium text-ink block">{d.counterparty}</span>
                    <span className="text-xs text-ink-muted">{d.type === 'liability' ? 'Meminjam' : 'Dipinjam'}</span>
                  </div>
                  <span className={`font-bold ${d.type === 'liability' ? 'text-semantic-expense' : 'text-semantic-income'}`}>
                    {formatCurrency(parseFloat(d.principal), locale, currency)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Charts - 1 Column Layout with Infographics */}
      <div className="flex flex-col gap-8">
        {/* Waterfall */}
        <div>
          <p className="text-sm text-ink-muted mb-4">{t('desc.waterfall')}</p>
          <WaterfallChart data={waterfallData} title={t('charts.waterfall')} />
        </div>

        {/* Area */}
        <div>
          <p className="text-sm text-ink-muted mb-4">{t('desc.area')}</p>
          <RunningAreaChart data={areaData} title={t('charts.area')} />
        </div>

        {/* Sankey */}
        <div>
          <p className="text-sm text-ink-muted mb-4">{t('desc.sankey')}</p>
          <SankeyDiagram data={sankeyCombined} title={t('charts.sankey_combined')} height={400} />
        </div>

        {/* Donut */}
        <div>
          <p className="text-sm text-ink-muted mb-4">{t('desc.donut')}</p>
          <DonutChart data={donutData} title={t('charts.donut')} />
        </div>

        {/* Treemap */}
        <div>
          <p className="text-sm text-ink-muted mb-4">{t('desc.treemap')}</p>
          <TreemapChart data={treemapData} title={t('charts.treemap')} />
        </div>

        {/* Sunburst */}
        <div>
          <p className="text-sm text-ink-muted mb-4">{t('desc.sunburst')}</p>
          <SunburstChart categories={sunburst.categories} items={sunburst.items} title={t('charts.sunburst')} />
        </div>
      </div>
      
      {/* Transaction History */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm mt-8">
        <h2 className="text-lg font-bold mb-4">{t('ledger.title')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
             <thead className="border-b bg-surface/50 text-ink-muted uppercase">
               <tr>
                 <th className="px-4 py-3">{t('ledger.table_no')}</th>
                 <th className="px-4 py-3">{t('ledger.table_desc')}</th>
                 <th className="px-4 py-3">{t('ledger.table_cat')}</th>
                 <th className="px-4 py-3 text-right">{t('ledger.table_amount')}</th>
                 <th className="px-4 py-3 text-right">{t('ledger.table_balance')}</th>
               </tr>
             </thead>
             <tbody className="divide-y">
               {areaData.map((d, i) => {
                 const tx = txs[i];
                 if (!tx) return null;
                 return (
                   <tr key={tx.id}>
                     <td className="px-4 py-3 text-ink-muted">{i+1}</td>
                     <td className="px-4 py-3">{tx.raw_text}</td>
                     <td className="px-4 py-3"><span className="bg-surface px-2 py-0.5 rounded text-xs">{tx.category}</span></td>
                     <td className={`px-4 py-3 text-right font-medium ${tx.type==='income'?'text-semantic-income':'text-semantic-expense'}`}>
                       {tx.type==='income'?'+':'-'} {formatCurrency(tx.amount, locale, currency)}
                     </td>
                     <td className="px-4 py-3 text-right font-bold tabular-nums">{formatCurrency(d.balance, locale, currency)}</td>
                   </tr>
                 );
               })}
             </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
