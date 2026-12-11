import { useTranslations } from 'next-intl';
import { getCategoryStyle } from '@/lib/category-emoji';
import { cleanDescription } from '@/lib/formatters';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Receipt } from 'lucide-react';
import Link from 'next/link';
import { formatDateID, formatTimeID } from '@/lib/date';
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

export function TransactionList({ data, loading }: { data: Transaction[]; loading: boolean }) {
  const { format } = useCurrency();
  const t = useTranslations('Dashboard');
  if (loading) {
    return (
      <div className="mt-2 space-y-3">
        <h3 className="text-sm font-semibold text-ink mb-3">{t("recent")}</h3>
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between gap-3 rounded-xl bg-card p-3 shadow-sm border border-card-border">
            <div className="flex items-center gap-3 flex-1">
              <Skeleton className="h-10 w-10 rounded-full shrink-0" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="mt-2">
        <h3 className="text-sm font-semibold text-ink mb-3">{t("recent")}</h3>
        <div className="rounded-xl border border-card-border bg-card shadow-sm">
          <EmptyState
            icon={<Receipt className="h-8 w-8" />}
            title={t("emptyTitle")}
            description={t("emptyDesc")}
            action={
              <Link href="/journal" className="text-sm font-semibold text-brand hover:underline">
                {t("seeAll")} Lihat Jurnal &rarr;rarr;
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-2">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">{t("recent")}</h3>
        <Link href="/journal" className="text-xs font-medium text-brand hover:underline">{t("seeAll")}</Link>
      </div>

      <div className="flex flex-col gap-2">
        {data.slice(0, 5).map((tx) => {
          const isIncome = tx.type === 'income';
          const amountNum = parseFloat(tx.amount);
          const date = new Date(tx.occurred_at);
          const dateStr = formatDateID(date, { day: 'numeric', month: 'short' }) + ' ' + formatTimeID(date, { hour: '2-digit', minute: '2-digit' });
          const style = getCategoryStyle(tx.category, tx.raw_text);
          const desc = cleanDescription(tx.raw_text, style.label);

          return (
            <div
              key={tx.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-card p-3 shadow-sm border border-card-border hover:bg-surface/30 dark:hover:bg-surface-border/10 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg"
                  style={{ backgroundColor: style.bgColor }}
                  title={style.label}
                >
                  <span aria-hidden="true">{style.emoji}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">{desc}</p>
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted mt-0.5">
                    <span className="font-medium truncate" style={{ color: style.color }}>{style.label}</span>
                    <span>•</span>
                    <span className="whitespace-nowrap">{dateStr}</span>
                  </div>
                </div>
              </div>
              <p className={`text-sm font-semibold tabular-nums shrink-0 whitespace-nowrap ${isIncome ? 'text-semantic-income' : 'text-semantic-expense'}`}>
                {isIncome ? '+' : '-'} {format(amountNum)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
