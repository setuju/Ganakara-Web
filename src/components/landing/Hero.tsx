'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanding } from './LandingProvider';

export function Hero() {
  const { t, locale } = useLanding();

  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 md:px-8 md:pt-24">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-300">
          <Sparkles className="h-3.5 w-3.5" />
          {t.hero.badge}
        </div>

        <h1 className="whitespace-pre-line text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
          {t.hero.title}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-zinc-400 md:text-lg">
          {t.hero.subtitle}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-500"
          >
            {t.hero.ctaPrimary}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-white/5"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        <p className="mt-6 text-xs text-zinc-400">{t.hero.trustLine}</p>
      </div>
    </section>
  );
}
