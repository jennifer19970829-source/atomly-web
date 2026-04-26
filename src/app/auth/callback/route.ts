/**
 * OAuth / Magic Link Callback
 *
 * Magic link emails contain URLs like:
 *   https://atomly.app/auth/callback?code=xxxxx
 *
 * Supabase exchanges the code for a session, sets cookies, redirects user.
 */
import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const redirectTo = searchParams.get('redirect_to') ?? '/';

  if (!code) {
    return NextResponse.redirect(`${origin}/auth/sign-in?error=missing_code`);
  }

  const supabase = await createServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error('[auth/callback] exchange failed:', error.message);
    return NextResponse.redirect(`${origin}/auth/sign-in?error=auth_failed`);
  }

  return NextResponse.redirect(`${origin}${redirectTo}`);
}
