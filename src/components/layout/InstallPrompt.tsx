'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Download, X, Share2 } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const STORAGE_KEY = 'ganakara-install-dismissed';

export function InstallPrompt() {
  const t = useTranslations('InstallPrompt');
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Skip if recently dismissed
    try {
      const dismissed = localStorage.getItem(STORAGE_KEY);
      if (dismissed && Date.now() - parseInt(dismissed, 10) < DISMISS_TTL_MS) return;
    } catch {
      // localStorage may be blocked — proceed silently
    }

    // Skip if already installed (standalone)
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    if ((window.navigator as unknown as { standalone?: boolean }).standalone) return;

    // iOS Safari — beforeinstallprompt does not fire; show manual hint
    const ua = navigator.userAgent;
    const iosDevice = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const iosSafari = iosDevice && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    if (iosSafari) {
      const timer = window.setTimeout(() => {
        setIsIos(true);
        setVisible(true);
      }, 4000);
      return () => window.clearTimeout(timer);
    }

    // Chromium install event
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    const onInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setVisible(false);
      }
    } catch (err) {
      console.warn('[pwa] install prompt failed:', err);
    } finally {
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label={t('title')}
      className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:max-w-sm rounded-xl border border-card-border bg-card p-4 shadow-lg animate-in slide-in-from-bottom-4 fade-in duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-brand/10 p-2">
          {isIos ? (
            <Share2 className="h-5 w-5 text-brand" />
          ) : (
            <Download className="h-5 w-5 text-brand" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-ink">{t('title')}</h3>
          <p className="mt-1 text-xs text-ink-muted">
            {isIos ? t('iosDescription') : t('description')}
          </p>
          {!isIos && (
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={handleInstall}
                className="rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand/90 transition-colors"
              >
                {t('install')}
              </button>
              <button
                onClick={handleDismiss}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
              >
                {t('later')}
              </button>
            </div>
          )}
        </div>
        <button
          onClick={handleDismiss}
          aria-label={t('dismiss')}
          className="rounded-md p-1 text-ink-muted hover:text-ink hover:bg-surface transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
