import {getRequestConfig} from 'next-intl/server';
import {notFound} from 'next/navigation';

export const locales = ['id', 'en'] as const;
export type AppLocale = (typeof locales)[number];

export default getRequestConfig(async (params) => {
  const { locale } = params;

  // Validate that the incoming `locale` parameter is valid
  if (!locale || !locales.includes(locale as AppLocale)) {
    notFound();
  }

  return {
    locale, // TypeScript now knows this is a string due to the check above
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
