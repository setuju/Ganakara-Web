'use client';

import { useLanding } from './LandingProvider';

export function HowItWorks() {
  const { t } = useLanding();

  return (
    <section id="how-it-works" className="bg-white/[0.02] px-4 py-20 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">{t.howItWorks.title}</h2>
          <p className="mt-3 text-zinc-400">{t.howItWorks.subtitle}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {t.howItWorks.steps.map((step, i) => (
            <div key={i} className="relative text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-blue-500 bg-blue-500/10 text-xl font-bold text-blue-400">
                {step.num}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{step.desc}</p>
              {i < t.howItWorks.steps.length - 1 && (
                <div className="absolute left-full top-7 hidden h-0.5 w-full -translate-x-1/2 bg-blue-500/30 md:block" style={{ width: 'calc(100% - 3.5rem)' }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
