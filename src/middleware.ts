import createMiddleware from 'next-intl/middleware';
import {locales} from './i18n';

export default createMiddleware({
  locales,
  defaultLocale: 'id'
});

export const config = {
  matcher: ['/', '/(id|en)/:path*', '/((?!_next|_vercel|.*\\..*).*)']
};
