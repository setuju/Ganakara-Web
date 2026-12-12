import '../globals.css';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {Providers} from '@/components/providers/Providers';
import {Toaster} from 'sonner';
import {AppShell} from '@/components/layout/AppShell';
import { InstallPrompt } from '@/components/layout/InstallPrompt';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Ganakara',
    statusBarStyle: 'default',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
  width: 'device-width',
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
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
    <html lang={locale} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased font-sans transition-colors duration-200" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <AppShell>
              {children}
              <Toaster richColors position="top-center" />
            </AppShell>
            <InstallPrompt />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
