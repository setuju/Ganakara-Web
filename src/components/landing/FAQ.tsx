'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanding } from './LandingProvider';

export function FAQ() {
  const { t } = useLanding();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="px-4 py-20 md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">{t.faq.title}</h2>

        <div className="space-y-3">
          {t.faq.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="text-base font-medium text-white">{item.q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform ${openIdx === i ? 'rotate-180' : ''}`} />
              </button>
              {openIdx === i && (
                <div className="border-t border-white/10 px-6 py-4">
                  <p className="text-sm leading-relaxed text-zinc-400">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
