import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Sesi 10: Admin is a standalone route (/admin, no locale prefix).
  // If a user lands on /id/admin or /en/admin (or any sub-path), redirect
  // to /admin to avoid React hydration crash from layout conflict:
  // [locale]/layout.tsx renders <html><body>, admin/layout.tsx also renders
  // <html><body>, Next.js mounts both → "Only one element on document allowed".
  const localeAdminMatch = pathname.match(/^\/(id|en)\/admin(?:\/(.*))?$/);
  if (localeAdminMatch) {
    const rest = localeAdminMatch[2] ? `/${localeAdminMatch[2]}` : '';
    const url = request.nextUrl.clone();
    url.pathname = `/admin${rest}`;
    return NextResponse.redirect(url);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/',
    '/(id|en)/:path*',
    '/((?!api|admin|_next|_vercel|\\.well-known|.*\\..*).*)',
  ],
};
