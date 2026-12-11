'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useLanding } from './LandingProvider';

export function Navbar() {
  const { t, locale, setLocale } = useLanding();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a15]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">G</div>
          <span className="text-lg font-bold text-white">{t.nav.brand}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">{t.nav.features}</a>
          <a href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors">{t.nav.howItWorks}</a>
          <a href="#faq" className="text-sm text-zinc-400 hover:text-white transition-colors">{t.nav.faq}</a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value as 'id' | 'en')}
            className="rounded-lg border border-white/20 bg-transparent px-3 py-1.5 text-sm text-white hover:bg-white/5"
            aria-label="Language"
          >
            <option value="id" className="bg-[#0a0a15]">🇮🇩 ID</option>
            <option value="en" className="bg-[#0a0a15]">🇬🇧 EN</option>
          </select>
          <Link href={`/${locale}/login`} className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors">
            {t.nav.signIn}
          </Link>
          <Link href={`/${locale}/login`} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors">
            {t.nav.start}
          </Link>
        </div>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0a0a15] p-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a href="#features" onClick={() => setOpen(false)} className="text-sm text-zinc-300">{t.nav.features}</a>
            <a href="#how-it-works" onClick={() => setOpen(false)} className="text-sm text-zinc-300">{t.nav.howItWorks}</a>
            <a href="#faq" onClick={() => setOpen(false)} className="text-sm text-zinc-300">{t.nav.faq}</a>
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as 'id' | 'en')}
              className="rounded-lg border border-white/20 bg-transparent px-3 py-2 text-sm text-white"
            >
              <option value="id" className="bg-[#0a0a15]">🇮🇩 Indonesia</option>
              <option value="en" className="bg-[#0a0a15]">🇬🇧 English</option>
            </select>
            <Link href={`/${locale}/login`} className="rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white">
              {t.nav.start}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
