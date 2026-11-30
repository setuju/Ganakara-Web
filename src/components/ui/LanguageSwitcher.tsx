'use client';

import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {Languages} from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === 'id' ? 'en' : 'id';
    router.replace(pathname, {locale: nextLocale});
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand transition-colors px-2 py-1 rounded-md hover:bg-surface"
      title="Ganti Bahasa / Change Language"
    >
      <Languages className="h-4 w-4" />
      <span className="uppercase">{locale}</span>
    </button>
  );
}
