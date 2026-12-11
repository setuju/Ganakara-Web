import '../globals.css';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { LandingProvider } from '@/components/landing/LandingProvider';
import type { LandingLocale } from '@/lib/landing-content';

export const metadata: Metadata = {
  title: 'Ganakara · Personal & Family Finance',
  description: 'AI-powered personal & family finance app for Indonesia. Bilingual parser, multi-currency, multi-workspace.',
};

async function detectServerLocale(): Promise<LandingLocale> {
  const h = await headers();
  const cfCountry = h.get('cf-ipcountry');
  const vercelCountry = h.get('x-vercel-ip-country');
  const acceptLang = (h.get('accept-language') || '').toLowerCase();

  const country = cfCountry || vercelCountry;
  if (country === 'ID') return 'id';
  if (country) return 'en';
  if (acceptLang.includes('id')) return 'id';
  if (acceptLang.includes('en')) return 'en';
  return 'id';
}

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
  const locale = await detectServerLocale();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body className="bg-[#0a0a15] text-zinc-100 antialiased font-sans">
        <LandingProvider initialLocale={locale}>
          {children}
        </LandingProvider>
      </body>
    </html>
  );
}
