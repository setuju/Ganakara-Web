export const BASE_CURRENCY = 'IDR';

// Static rates for Phase A (1 IDR = X Foreign)
// In Phase B, this will be replaced by an API call to currency_rates table
export const IDR_TO_RATES: Record<string, number> = {
  IDR: 1,
  USD: 1 / 16000,
  GBP: 1 / 20000,
  EUR: 1 / 17000,
  AUD: 1 / 10500,
  CAD: 1 / 11800,
  SGD: 1 / 12000,
  JPY: 1 / 105,
};

export function formatCurrency(amount: number | string, locale: string = 'id', displayCurrency: string = 'IDR'): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return locale === 'en' ? '$0.00' : 'Rp 0';

  const rate = IDR_TO_RATES[displayCurrency] || 1;
  const converted = num * rate;

  return new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'id-ID', {
    style: 'currency',
    currency: displayCurrency,
    minimumFractionDigits: displayCurrency === 'IDR' ? 0 : 2,
    maximumFractionDigits: displayCurrency === 'IDR' ? 0 : 2,
  }).format(converted);
}
