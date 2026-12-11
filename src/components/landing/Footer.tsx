'use client';

import Link from 'next/link';
import { useLanding } from './LandingProvider';

export function Footer() {
  const { t } = useLanding();

  return (
    <footer className="border-t border-white/10 bg-[#06060e] px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">G</div>
              <span className="text-lg font-bold text-white">{t.nav.brand}</span>
            </div>
            <p className="mt-3 text-sm text-zinc-400">{t.footer.tagline}</p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">{t.footer.sections.product.title}</h3>
            <ul className="space-y-2">
              {t.footer.sections.product.links.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-sm text-zinc-400 hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">{t.footer.sections.legal.title}</h3>
            <ul className="space-y-2">
              {t.footer.sections.legal.links.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-zinc-400 hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">{t.footer.sections.about.title}</h3>
            <ul className="space-y-2">
              {t.footer.sections.about.links.map((link, i) => (
                <li key={i}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-zinc-400">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
