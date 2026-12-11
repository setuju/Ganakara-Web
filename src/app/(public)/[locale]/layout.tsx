import '../../globals.css';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Link from 'next/link';
import { Globe } from 'lucide-react';

export const metadata: Metadata = {
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function PublicLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const messages = await getMessages();
  const otherLocale = locale === 'id' ? 'en' : 'id';

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased font-sans min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {/* Public header — minimal, no sidebar */}
          <header className="border-b border-card-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
            <div className="mx-auto flex max-w-4xl items-center justify-between px-4 md:px-8 h-16">
              <Link href={`/${locale}`} className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand font-bold text-white text-base">G</div>
                <span className="text-lg font-bold tracking-tight">Ganakara</span>
              </Link>
              <div className="flex items-center gap-3">
                <a
                  href={`/${otherLocale}${typeof window !== 'undefined' ? window.location.pathname.replace(/^\/(id|en)/, '') : ''}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-card-border px-3 py-1.5 text-xs text-ink-muted hover:text-ink hover:bg-surface transition"
                >
                  <Globe className="h-3.5 w-3.5" />
                  {otherLocale.toUpperCase()}
                </a>
                <Link
                  href={`/${locale}/login`}
                  className="rounded-lg bg-brand px-4 py-1.5 text-sm font-medium text-white hover:bg-brand/90 transition"
                >
                  {locale === 'id' ? 'Masuk' : 'Sign In'}
                </Link>
              </div>
            </div>
          </header>

          <main className="flex-1">
            {children}
          </main>

          <footer className="border-t border-card-border py-6 text-center text-xs text-ink-muted">
            © 2026 Ganakara ·{' '}
            <Link href={`/${locale}`} className="hover:text-ink">
              {locale === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
            </Link>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
