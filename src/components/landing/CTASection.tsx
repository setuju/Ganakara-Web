'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanding } from './LandingProvider';

export function CTASection() {
  const { t, locale } = useLanding();

  return (
    <section className="relative overflow-hidden px-4 py-20 md:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">{t.cta.title}</h2>
        <p className="mt-4 text-zinc-400">{t.cta.subtitle}</p>

        <div className="mt-8">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-4 text-base font-medium text-white transition-colors hover:bg-blue-500"
          >
            {t.cta.button}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <p className="mt-4 text-xs text-zinc-500">{t.cta.trustLine}</p>
      </div>
    </section>
  );
}
