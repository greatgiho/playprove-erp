import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { ERP_STATIC_PATH_PREFIXES, isErpLegacyPageKey } from '@/lib/erpRoutes';

const STATIC_FIRST = new Set<string>([...ERP_STATIC_PATH_PREFIXES]);

function firstPathSegment(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  return parts[0] ?? '';
}

/**
 * 알 수 없는 최상위 경로는 대시보드로 보내고, `/`는 `/dashboard`로 돌립니다.
 * `public`의 `/css`, `/js` 등은 통과시킵니다.
 */
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === '/' || pathname === '') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  const first = firstPathSegment(pathname);
  if (!first) {
    return NextResponse.next();
  }

  if (STATIC_FIRST.has(first) || pathname.includes('.')) {
    return NextResponse.next();
  }

  if (!isErpLegacyPageKey(first)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|_next/data).*)'],
};
