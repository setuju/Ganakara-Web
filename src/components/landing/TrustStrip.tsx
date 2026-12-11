'use client';

import { useLanding } from './LandingProvider';

export function TrustStrip() {
  const { t } = useLanding();

  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-4 md:px-8">
        {t.trust.items.map((item, i) => (
          <div key={i} className="flex items-center justify-center gap-2 text-sm text-zinc-400">
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
