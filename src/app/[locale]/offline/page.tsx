import { getTranslations, setRequestLocale } from 'next-intl/server';
import { WifiOff } from 'lucide-react';

export default async function OfflinePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Offline');

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="rounded-full bg-brand/10 p-6">
        <WifiOff className="h-12 w-12 text-brand" />
      </div>
      <h1 className="text-2xl font-bold text-ink">{t('title')}</h1>
      <p className="max-w-md text-sm text-ink-muted">{t('description')}</p>
      <a
        href={`/${locale}`}
        className="mt-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand/90 transition-colors"
      >
        {t('retry')}
      </a>
    </div>
  );
}
