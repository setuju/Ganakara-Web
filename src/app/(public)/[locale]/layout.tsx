import '../../globals.css';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { PublicHeader } from '@/components/layout/PublicHeader';
import Link from 'next/link';

export const metadata: Metadata = {
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function PublicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body className="bg-[#0a0a15] text-zinc-100 antialiased font-sans min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <PublicHeader />
          
          <main className="flex-1 w-full mx-auto max-w-4xl px-4 md:px-8 py-12">
            {children}
          </main>

          <footer className="border-t border-white/10 bg-[#06060e] py-8 mt-auto">
            <div className="mx-auto max-w-6xl px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-sm text-zinc-500">
                © 2026 Ganakara. {locale === 'id' ? 'Semua hak dilindungi.' : 'All rights reserved.'}
              </div>
              <div className="flex items-center gap-4 text-sm text-zinc-400">
                <Link href={`/${locale}/legal/terms`} className="hover:text-white transition-colors">
                  {locale === 'id' ? 'Syarat Layanan' : 'Terms of Service'}
                </Link>
                <Link href={`/${locale}/legal/privacy`} className="hover:text-white transition-colors">
                  {locale === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy'}
                </Link>
                <Link href={`/${locale}/contact`} className="hover:text-white transition-colors">
                  {locale === 'id' ? 'Kontak' : 'Contact'}
                </Link>
                <Link href="/" className="hover:text-white transition-colors">
                  {locale === 'id' ? 'Beranda' : 'Home'}
                </Link>
              </div>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
