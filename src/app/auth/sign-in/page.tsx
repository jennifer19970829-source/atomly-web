'use client';

import { useState } from 'react';
import { createBrowserClient } from '@/lib/supabase/client';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createBrowserClient();
      const { error: authError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (authError) throw authError;

      // Redirect to "check your email" page
      window.location.href = `/auth/check-email?email=${encodeURIComponent(email)}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : '寄送失敗、請再試一次');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-dvh flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm space-y-8">
        {/* Brand */}
        <div className="text-center space-y-2">
          <a href="/" className="inline-block">
            <h1 className="text-3xl font-bold tracking-tight">
              Atomly<span className="text-indigo">.</span>
            </h1>
          </a>
          <p className="text-sm text-grey-1">登入後可以收藏 atoms、寫反思、看推薦</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-lg border border-grey-3 focus:border-indigo focus:outline-none focus:ring-2 focus:ring-indigo-light text-base"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading || !email}
            className="w-full py-3 rounded-lg bg-black text-white font-medium hover:bg-indigo-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '寄送中...' : '寄登入連結到我的 Email'}
          </button>
        </form>

        {/* Helper text */}
        <p className="text-xs text-grey-2 text-center">
          沒有密碼、我們會寄一個一次性登入連結給妳。
          <br />
          點連結 = 自動登入。
        </p>

        {/* Back to feed */}
        <p className="text-center text-sm">
          <a href="/" className="text-grey-1 hover:text-indigo">
            ← 不登入、繼續逛
          </a>
        </p>
      </div>
    </main>
  );
}
