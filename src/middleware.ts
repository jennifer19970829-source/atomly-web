/**
 * Atomly Edge Middleware
 *
 * Runs on every request before page renders. Responsibilities:
 *   1. Anonymous session cookie (atomly_anon_id) — for users not signed in
 *   2. EU geo-block — v0 doesn't support EU due to GDPR (returns 451)
 *   3. Supabase session refresh — keep auth tokens fresh
 *
 * v1+ migration plan: relax EU block by adding cookie consent + privacy policy
 */
import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

// 32 EU/EFTA country codes (ISO 3166-1 alpha-2)
const EU_BLOCK_LIST = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
  'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  // EFTA (also blocked)
  'IS', 'LI', 'NO', 'CH',
  // UK (post-Brexit but still GDPR-equivalent)
  'GB',
]);

const ANON_COOKIE_NAME = 'atomly_anon_id';
const ANON_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function generateAnonId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export async function middleware(request: NextRequest) {
  // ---------- 1. EU Geo-block ----------
  const country = request.headers.get('x-vercel-ip-country');
  if (country && EU_BLOCK_LIST.has(country.toUpperCase())) {
    return new NextResponse(
      `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Atomly is not yet available in your region</title><style>body{font-family:system-ui,sans-serif;max-width:520px;margin:80px auto;padding:24px;color:#0A0A0A;line-height:1.6}h1{font-weight:700;font-size:28px;margin-bottom:16px}p{color:#525252}a{color:#4F46E5;text-decoration:none}</style></head><body><h1>Atomly is not yet available in your region.</h1><p>We're building Atomly first for Chinese-speaking knowledge workers and haven't yet completed GDPR compliance work for European users.</p><p>If you'd like to be notified when we launch in your region, write to <a href="mailto:hi@atomly.app">hi@atomly.app</a>.</p></body></html>`,
      {
        status: 451,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      },
    );
  }

  // ---------- 2. Initialize response (will mutate cookies) ----------
  let response = NextResponse.next({ request });

  // ---------- 3. Anonymous Session Cookie ----------
  const existingAnonId = request.cookies.get(ANON_COOKIE_NAME)?.value;
  if (!existingAnonId) {
    const newAnonId = generateAnonId();
    response.cookies.set(ANON_COOKIE_NAME, newAnonId, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: ANON_COOKIE_MAX_AGE,
      path: '/',
    });
  }

  // ---------- 4. Supabase session refresh ----------
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseAnonKey) {
    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    });
    // Refresh session if expired (won't error if no session)
    await supabase.auth.getUser();
  }

  return response;
}

export const config = {
  // Run on all routes EXCEPT static assets + Next internals
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)).*)',
  ],
};
