'use client';

import { useLanding } from './LandingProvider';

export function Features() {
  const { t } = useLanding();

  return (
    <section id="features" className="px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">{t.features.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-400">{t.features.subtitle}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((item, i) => (
            <div
              key={i}
              className="group rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-blue-500/30 hover:bg-white/[0.05]"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-2xl">
                {item.icon}
              </div>
              <h3 className="mb-2 text-base font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
