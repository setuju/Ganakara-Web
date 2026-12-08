'use client';

import { useEffect } from 'react';

export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('serviceWorker' in navigator)) return;
    // Only register in production; Serwist is disabled in dev
    if (process.env.NODE_ENV !== 'production') return;

    const register = async () => {
      try {
        const reg = await navigator.serviceWorker.register('/sw.js', {
          scope: '/',
        });
        console.log('[pwa] SW registered:', reg.scope);
      } catch (err) {
        console.warn('[pwa] SW registration failed:', err);
      }
    };

    register();
  }, []);

  return null;
}
