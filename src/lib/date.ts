/**
 * Date formatting helpers — hydration-safe.
 *
 * WHY: When rendering dates during SSR (Next.js), `new Date().toLocaleDateString()`
 * uses the server's timezone (UTC in production). During client hydration,
 * the same call uses the browser's timezone (Asia/Jakarta for most users).
 * If the server is at 23:30 UTC and the user is in WIB (UTC+7), the client
 * sees "next day" while the server rendered "today" → hydration mismatch.
 *
 * FIX: Always pass `timeZone: 'Asia/Jakarta'` explicitly so both server
 * and client render the SAME date/time string. Ganakara is Indonesia-first,
 * so Jakarta time is the correct display timezone for all users.
 */

export const GANAKARA_TZ = 'Asia/Jakarta';

function toDate(value: Date | string | number): Date {
  if (value instanceof Date) return value;
  return new Date(value);
}

/**
 * Format a date as Indonesian date string (e.g. "Senin, 10 Desember 2026").
 * Hydration-safe: always uses Asia/Jakarta timezone.
 */
export function formatDateID(
  value: Date | string | number,
  options?: Intl.DateTimeFormatOptions,
): string {
  return toDate(value).toLocaleDateString('id-ID', {
    timeZone: GANAKARA_TZ,
    ...options,
  });
}

/**
 * Format a date as English date string (e.g. "Monday, December 10, 2026").
 * Hydration-safe: always uses Asia/Jakarta timezone.
 */
export function formatDateEN(
  value: Date | string | number,
  options?: Intl.DateTimeFormatOptions,
): string {
  return toDate(value).toLocaleDateString('en-US', {
    timeZone: GANAKARA_TZ,
    ...options,
  });
}

/**
 * Format a date as time string (e.g. "14:30").
 * Hydration-safe: always uses Asia/Jakarta timezone.
 */
export function formatTimeID(
  value: Date | string | number,
  options?: Intl.DateTimeFormatOptions,
): string {
  return toDate(value).toLocaleTimeString('id-ID', {
    timeZone: GANAKARA_TZ,
    ...options,
  });
}

/**
 * Convenience: pick locale-specific date formatter.
 */
export function formatDate(
  value: Date | string | number,
  locale: string,
  options?: Intl.DateTimeFormatOptions,
): string {
  return locale === 'id' ? formatDateID(value, options) : formatDateEN(value, options);
}
