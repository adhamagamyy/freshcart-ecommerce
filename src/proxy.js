import { NextResponse } from 'next/server';

const PROTECTED_ROUTES = [
  '/cart',
  '/wishlist',
  '/checkout',
  '/allorders',
  '/profile',
  '/change-password',
];

const GUEST_ROUTES = [
  '/login',
  '/register',
  '/forgot-password',
  '/verify-code',
  '/reset-password',
];

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('freshcart_token')?.value;

  const isProtected = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const isGuest = GUEST_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isProtected && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isGuest && token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/cart/:path*',
    '/wishlist/:path*',
    '/checkout/:path*',
    '/allorders/:path*',
    '/profile/:path*',
    '/change-password/:path*',
    '/login',
    '/register',
    '/forgot-password',
    '/verify-code',
    '/reset-password',
  ],
};
