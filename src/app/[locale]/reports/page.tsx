'use client';

import { useState, useMemo, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { SEED_DATA, ReportTx } from '@/types/reports';
import { SankeyDiagram } from '@/components/reports/SankeyChart';
import { DonutChart, TreemapChart, SunburstChart } from '@/components/reports/BreakdownCharts';
import { WaterfallChart, RunningAreaChart } from '@/components/reports/WaterfallArea';
import { ArrowUpRight, ArrowDownRight, Wallet, Percent, Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function ReportsPage() {
  const t = useTranslations('Reports');
  const [txs, setTxs] = useState<ReportTx[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form state
  const [desc, setDesc] = useState('');
  const [cat, setCat] = useState('food.snack');
  const [type, setType] = useState<'income'|'expense'>('expense');
  const [amt, setAmt] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setTxs(SEED_DATA);
      setIsLoading(false);
    }, 500);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amt) return;
    const newTx: ReportTx = {
      id: Date.now().toString(),
      raw_text: desc,
      category: cat,
      type,
      amount: parseFloat(amt),
      occurred_at: new Date().toISOString(),
    };
    setTxs(prev => [...prev, newTx]);
    toast.success('Transaksi ditambahkan');
    setDesc(''); setAmt('');
  };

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
      const prevBal = currentBal;
      if (tx.type === 'income') {
        inc += tx.amount; currentBal += tx.amount;
        incomeSources[tx.raw_text] = (incomeSources[tx.raw_text] || 0) + tx.amount;
      } else {
        exp += tx.amount; currentBal -= tx.amount;
        const mainCat = tx.category.split('.')[0];
        expenseCats[mainCat] = (expenseCats[mainCat] || 0) + tx.amount;
        if (!expenseItems[mainCat]) expenseItems[mainCat] = [];
        expenseItems[mainCat].push({ name: tx.raw_text, value: tx.amount });
      }
      wf.push({
        name: `Tx${i+1}`,
        base: tx.type === 'income' ? prevBal : currentBal,
        delta: tx.type === 'income' ? tx.amount : -tx.amount,
        cumulative: currentBal
      });
      ar.push({ name: `Tx${i+1}`, balance: currentBal });
    });

    const netFlow = inc - exp;
    const savRate = inc > 0 ? (netFlow / inc) * 100 : 0;

    // Build Sankey Data
    const nodes: { name: string }[] = [];
    const links: { source: number; target: number; value: number }[] = [];
    const nodeMap = new Map<string, number>();
    
    const addNode = (name: string) => {
      if (!nodeMap.has(name)) { nodeMap.set(name, nodes.length); nodes.push({ name }); }
      return nodeMap.get(name)!;
    };
    const addLink = (source: string, target: string, value: number) => {
      if (value > 0) links.push({ source: addNode(source), target: addNode(target), value });
    };

    Object.entries(incomeSources).forEach(([src, val]) => addLink(src, 'Total Income', val));
    if (netFlow > 0) addLink('Total Income', 'Net Surplus', netFlow);
    if (exp > 0) addLink('Total Income', 'Total Expense', exp);
    Object.entries(expenseCats).forEach(([c, val]) => addLink('Total Expense', c, val));

    // Donut
    const dData = Object.keys(expenseCats).map(k => ({ name: k, value: expenseCats[k] }));

    return {
      totalIncome: inc, totalExpense: exp, net: netFlow, savingsRate: savRate,
      sankeyCombined: { nodes, links },
      donutData: dData, treemapData: dData.map(d => ({ name: d.name, size: d.value })),
      sunburst: { categories: dData, items: expenseItems },
      waterfallData: wf, areaData: ar
    };
  }, [txs]);

  if (isLoading) return <div className="p-12 text-center text-ink-muted animate-pulse">Memuat laporan...</div>;

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-sm text-ink-muted">{t('subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2"><ArrowUpRight className="h-4 w-4 text-semantic-income" /><p className="text-sm font-medium">{t('kpi.income')}</p></div>
          <h3 className="text-2xl font-bold tabular-nums text-semantic-income">Rp {totalIncome.toLocaleString('id-ID')}</h3>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2"><ArrowDownRight className="h-4 w-4 text-semantic-expense" /><p className="text-sm font-medium">{t('kpi.expense')}</p></div>
          <h3 className="text-2xl font-bold tabular-nums text-semantic-expense">Rp {totalExpense.toLocaleString('id-ID')}</h3>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-ink-muted mb-2"><Wallet className="h-4 w-4 text-brand" /><p className="text-sm font-medium">{t('kpi.net')}</p></div>
          <h3 className={`text-2xl font-bold tabular-nums ${net >= 0 ? 'text-semantic-income' : 'text-semantic-expense'}`}>
            {net >= 0 ? '+' : ''} Rp {net.toLocaleString('id-ID')}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DonutChart data={donutData} title={t('charts.donut')} />
        <TreemapChart data={treemapData} title={t('charts.treemap')} />
        <SunburstChart categories={sunburst.categories} items={sunburst.items} title={t('charts.sunburst')} />
        <WaterfallChart data={waterfallData} title={t('charts.waterfall')} />
        <RunningAreaChart data={areaData} title={t('charts.area')} />
        
        <div className="lg:col-span-2">
           <SankeyDiagram data={sankeyCombined} title={t('charts.sankey_combined')} height={400} />
        </div>
      </div>
      
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-4">{t('ledger.title')}</h2>
        <form onSubmit={handleAdd} className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-card-border">
          <input type="text" placeholder={t('ledger.form_desc')} value={desc} onChange={e=>setDesc(e.target.value)} className="flex-1 min-w-[200px] rounded-lg border p-2 text-sm bg-surface" />
          <select value={cat} onChange={e=>setCat(e.target.value)} className="rounded-lg border p-2 text-sm bg-surface">
            <option value="food.fruit">Buah</option>
            <option value="food.snack">Jajan</option>
            <option value="food.noodles">Mie/Bakso</option>
            <option value="food.dinner">Makan Berat</option>
            <option value="social.family">Keluarga</option>
          </select>
          <select value={type} onChange={e=>setType(e.target.value as 'income'|'expense')} className="rounded-lg border p-2 text-sm bg-surface">
            <option value="expense">{t('ledger.filter_expense')}</option>
            <option value="income">{t('ledger.filter_income')}</option>
          </select>
          <input type="number" placeholder="Nominal" value={amt} onChange={e=>setAmt(e.target.value)} className="w-[120px] rounded-lg border p-2 text-sm bg-surface" />
          <button type="submit" className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-hover"><Plus className="h-4 w-4 inline mr-1" />{t('ledger.save')}</button>
        </form>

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
                 return (
                   <tr key={tx.id}>
                     <td className="px-4 py-3 text-ink-muted">{i+1}</td>
                     <td className="px-4 py-3">{tx.raw_text}</td>
                     <td className="px-4 py-3"><span className="bg-surface px-2 py-0.5 rounded text-xs">{tx.category}</span></td>
                     <td className={`px-4 py-3 text-right font-medium ${tx.type==='income'?'text-semantic-income':'text-semantic-expense'}`}>
                       {tx.type==='income'?'+':'-'} Rp {tx.amount.toLocaleString('id-ID')}
                     </td>
                     <td className="px-4 py-3 text-right font-bold tabular-nums">Rp {d.balance.toLocaleString('id-ID')}</td>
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
