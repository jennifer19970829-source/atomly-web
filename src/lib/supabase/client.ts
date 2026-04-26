/**
 * Browser Supabase Client
 *
 * Use in Client Components ('use client'):
 *   const supabase = createBrowserClient();
 *   const { data } = await supabase.from('pieces').select();
 */
import { createBrowserClient as createSSRBrowserClient } from '@supabase/ssr';
import type { Database } from './types';

export function createBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY env var',
    );
  }

  return createSSRBrowserClient<Database>(url, anonKey);
}
