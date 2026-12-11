export type LandingLocale = 'id' | 'en';

const ID_TIMEZONES = [
  'Asia/Jakarta',    // WIB (UTC+7)
  'Asia/Makassar',   // WITA (UTC+8)
  'Asia/Jayapura',   // WIT (UTC+9)
  'Asia/Pontianak',  // WIB
];

const STORAGE_KEY = 'ganakara-landing-lang';

/**
 * Client-side detection: timezone-based.
 * Falls back to initialLocale (from server) if no clear signal.
 */
export function detectClientLocale(serverInitial: LandingLocale): LandingLocale {
  if (typeof window === 'undefined') return serverInitial;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'id' || stored === 'en') return stored;
  } catch {
    // ignore storage errors
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (ID_TIMEZONES.includes(tz)) return 'id';
    if (tz) return 'en'; // any other explicit timezone → EN
  } catch {
    // ignore
  }

  return serverInitial;
}

export function setLandingLocale(locale: LandingLocale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // ignore storage errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }
}
