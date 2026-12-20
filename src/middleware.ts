import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

const SESSION_COOKIES = [
  '__Secure-next-auth.session-token',
  'next-auth.session-token',
];

function hasSessionCookie(request: NextRequest): boolean {
  return SESSION_COOKIES.some(name => request.cookies.has(name));
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true') {
    const isBypassed =
      pathname.startsWith('/api') ||
      pathname.startsWith('/_next') ||
      pathname.startsWith('/_vercel') ||
      pathname.startsWith('/.well-known') ||
      pathname.includes('/maintenance') ||
      /\.[^/]+$/.test(pathname);
    if (!isBypassed) {
      const locale = pathname.startsWith('/en') ? 'en' : 'id';
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/maintenance`;
      return NextResponse.redirect(url, 307);
    }
  }

  // Sesi 10: Admin standalone redirect
  const localeAdminMatch = pathname.match(/^\/(id|en)\/admin(?:\/(.*))?$/);
  if (localeAdminMatch) {
    const rest = localeAdminMatch[2] ? `/${localeAdminMatch[2]}` : '';
    const url = request.nextUrl.clone();
    url.pathname = `/admin${rest}`;
    return NextResponse.redirect(url);
  }

  // Sesi 14: Auth guard for dashboard (exclude login, legal, join, offline)
  const dashboardMatch = pathname.match(/^\/(id|en)(?!\/(login|legal|join|offline|contact))(?:\/.*)?$/);
  if (dashboardMatch && !hasSessionCookie(request)) {
    const locale = dashboardMatch[1];
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/login`;
    return NextResponse.redirect(url);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/(id|en)/:path*',
    '/((?!api|admin|_next|_vercel|\\.well-known|.*\\..*).+)',
  ],
};
