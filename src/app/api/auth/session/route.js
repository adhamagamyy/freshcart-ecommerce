import { NextResponse } from 'next/server';
import { BASE_URL, ENDPOINTS } from '@/lib/endpoints';

const COOKIE_NAME = 'freshcart_token';

export async function GET(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
  }

  try {
    const res = await fetch(`${BASE_URL}${ENDPOINTS.VERIFY_TOKEN}`, {
      headers: { token },
      cache: 'no-store',
    });
    if (!res.ok) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
    }
    const data = await res.json();
    return NextResponse.json({
      authenticated: true,
      user: data.decoded || null,
    });
  } catch {
    return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
  }
}

export async function POST(request) {
  try {
    const { token } = await request.json();
    if (!token) {
      return NextResponse.json({ error: 'Token is required' }, { status: 400 });
    }

    const proto = request.headers.get('x-forwarded-proto') || request.nextUrl.protocol;
    const isSecure = proto === 'https' || proto === 'https:';

    const response = NextResponse.json({ success: true });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: false, // readable by client axios interceptor if needed
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      secure: isSecure,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(COOKIE_NAME, '', {
    httpOnly: false,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
