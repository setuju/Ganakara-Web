'use client';

import Link from 'next/link';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { Globe } from 'lucide-react';

export function PublicHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const otherLocale = locale === 'id' ? 'en' : 'id';

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a15]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 md:px-8 h-16">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand font-bold text-white text-base">G</div>
          <span className="text-lg font-bold tracking-tight text-white">Ganakara</span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.replace(pathname, { locale: otherLocale })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs text-zinc-300 hover:text-white hover:bg-white/5 transition"
          >
            <Globe className="h-3.5 w-3.5" />
            {otherLocale.toUpperCase()}
          </button>
          <Link
            href={`/${locale}/login`}
            className="rounded-lg bg-brand px-4 py-1.5 text-sm font-medium text-white hover:bg-brand/90 transition"
          >
            {locale === 'id' ? 'Masuk' : 'Sign In'}
          </Link>
        </div>
      </div>
    </header>
  );
}
