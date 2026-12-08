import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Uploaded files and API routes skip locale routing and the admin check
  if (pathname.startsWith('/uploads') || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const pathWithoutLocale = pathname.replace(/^\/(ar|en)/, '');
  const corePath = pathWithoutLocale === '' ? '/' : pathWithoutLocale;

  // Public exceptions for authentication
  const isPublicAuthRoute = corePath === '/admin/login' || corePath === '/api/auth/login';

  // Admin routes matching /admin, /admin/*, /dashboard, /dashboard/*
  const isAdminRoute =
    corePath === '/admin' ||
    corePath.startsWith('/admin/') ||
    corePath === '/dashboard' ||
    corePath.startsWith('/dashboard/');

  if (isAdminRoute && !isPublicAuthRoute) {
    const sessionToken = request.cookies.get('nsr_session_token')?.value;

    if (!sessionToken) {
      const localeMatch = pathname.match(/^\/(ar|en)/);
      const localePrefix = localeMatch ? localeMatch[0] : `/${routing.defaultLocale}`;
      const loginUrl = new URL(`${localePrefix}/admin/login`, request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Handle i18n routing for everything else
  return intlMiddleware(request);
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
