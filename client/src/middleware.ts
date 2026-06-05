import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const cookieName = process.env.NEXT_PUBLIC_COOKIE_NAME || "vendata_session_token";
  const token = request.cookies.get(cookieName)?.value;
  const path = request.nextUrl.pathname;

  const isProtectedRoute = path.startsWith('/dashboard') || path.startsWith('/library');
  const isAuthRoute = path === '/login' || path === '/register';

  if (isProtectedRoute && !token) return NextResponse.redirect(new URL('/login', request.url));
  if (isAuthRoute && token) return NextResponse.redirect(new URL('/dashboard', request.url));

  return NextResponse.next();
}

export const config = { matcher: ['/dashboard/:path*', '/library/:path*', '/login', '/register'] };