import createMiddleware from 'next-intl/middleware';
import {locales} from './i18n';

export default createMiddleware({
  locales,
  defaultLocale: 'id'
});

export const config = {
  // Match only internationalized pathnames, explicitly EXCLUDING .well-known and static files
  matcher: [
    '/',
    '/(id|en)/:path*',
    // Match all paths except those starting with:
    // api, _next, _vercel, .well-known, or containing a dot (e.g., favicon.ico, image.png)
    '/((?!api|_next|_vercel|\\.well-known|.*\\..*).*)'
  ]
};
