/**
 * Currency formatting utilities.
 * Base currency in DB is IDR. Frontend converts IDR to target currency for display.
 */

export function convertFromIDR(amountIDR: number, targetCurrency: string, rates: Record<string, number>): number {
  if (targetCurrency === 'IDR') return amountIDR;
  const rate = rates[targetCurrency];
  if (!rate) return amountIDR; // fallback
  return amountIDR * rate;
}

export function formatMoney(
  amountIDR: number,
  currency: string,
  rates: Record<string, number>,
  options: Intl.NumberFormatOptions = {}
): string {
  const converted = convertFromIDR(amountIDR, currency, rates);
  
  let locale = 'id-ID';
  if (currency === 'USD') locale = 'en-US';
  else if (['GBP', 'EUR', 'AUD', 'CAD', 'SGD'].includes(currency)) locale = 'en-GB';
  else if (currency === 'JPY') locale = 'ja-JP';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: currency === 'JPY' || currency === 'IDR' ? 0 : 2,
    minimumFractionDigits: currency === 'JPY' || currency === 'IDR' ? 0 : 2,
    ...options,
  }).format(converted);
}
