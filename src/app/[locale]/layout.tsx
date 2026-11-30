import '../globals.css';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {Providers} from '@/components/providers/Providers';
import {Toaster} from 'sonner';
import {AppShell} from '@/components/layout/AppShell';

export default async function LocaleLayout({
  children,
  params: {locale}
}: {
  children: React.ReactNode;
  params: {locale: string};
}) {
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased font-sans transition-colors duration-200">
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <AppShell>
              {children}
              <Toaster richColors position="top-center" />
            </AppShell>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
