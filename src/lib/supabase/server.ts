/**
 * Server Supabase Client
 *
 * Use in:
 * - Server Components (default)
 * - Route Handlers (app/api/*)
 * - Server Actions
 *
 * Example:
 *   const supabase = await createServerClient();
 *   const { data } = await supabase.from('pieces').select();
 */
import { createServerClient as createSSRServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

/**
 * Standard server client — auto-tracks user session via cookies.
 * Use this in 99% of Server Components / API routes.
 */
export async function createServerClient() {
  const cookieStore = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Missing Supabase env vars');
  }

  return createSSRServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options as CookieOptions);
          });
        } catch {
          // Server Components can't set cookies — middleware handles refresh
        }
      },
    },
  });
}

/**
 * Service Role client — BYPASSES RLS, for trusted server operations only.
 * NEVER expose to browser. Use sparingly:
 * - Cron jobs (news ingestion, daily digest)
 * - Admin operations
 * - LLM piece generation
 */
export function createServiceRoleClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error('Missing service role env vars');
  }

  return createClient<Database>(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
