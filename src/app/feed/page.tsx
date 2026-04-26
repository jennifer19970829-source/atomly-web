/**
 * Feed Page — 2-tab variant (Tier 3 full)
 *
 * Tabs: 新推薦 (default) / 我關注的 atom
 * v0: both tabs show same data (cold start). Tier 4 adds real recommendation logic.
 */
import Link from 'next/link';
import { Suspense } from 'react';
import { createServerClient } from '@/lib/supabase/server';
import type { Piece, Atom } from '@/lib/supabase/types';
import { FeedTabs } from '@/components/FeedTabs';

type PieceWithAtom = Piece & { atoms: Atom | null };

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function getPieces(): Promise<PieceWithAtom[]> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from('pieces')
    .select('*, atoms(*)')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(20);

  if (error) {
    console.error('[feed] fetch failed:', error.message);
    return [];
  }
  return (data as PieceWithAtom[]) ?? [];
}

export default async function FeedPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const activeTab = tab === 'saved' ? 'saved' : 'new';
  const pieces = await getPieces();
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="min-h-dvh max-w-app mx-auto px-4 py-6 sm:px-6 sm:py-10">
      {/* Header */}
      <header className="flex items-baseline justify-between mb-2">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Atomly<span className="text-indigo">.</span>
        </Link>
        {user ? (
          <form action="/auth/sign-out" method="POST" className="inline">
            <button type="submit" className="text-sm text-grey-1 hover:text-indigo">
              登出
            </button>
          </form>
        ) : (
          <Link href="/auth/sign-in" className="text-sm text-grey-1 hover:text-indigo">
            登入
          </Link>
        )}
      </header>

      {/* Slogan strip */}
      <p className="text-sm text-grey-2 italic mb-6">用碎片時間，拼出深度的世界</p>

      {/* Tabs */}
      <Suspense>
        <FeedTabs activeTab={activeTab} />
      </Suspense>

      {/* Empty state */}
      {pieces.length === 0 ? (
        <div className="border border-dashed border-grey-3 rounded-xl p-8 text-center">
          <p className="text-grey-1 mb-2">還沒有 piece 上線。</p>
          <p className="text-sm text-grey-2">
            如果妳是 admin、檢查 supabase migrations 都跑了 (0001 + 0002 + 0003)
          </p>
        </div>
      ) : activeTab === 'saved' && !user ? (
        <div className="border border-dashed border-grey-3 rounded-xl p-8 text-center">
          <p className="text-grey-1 mb-2">登入後可以看妳關注的 atoms</p>
          <Link
            href="/auth/sign-in"
            className="inline-block mt-2 px-4 py-2 rounded-full bg-indigo text-white text-sm font-medium"
          >
            登入
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {pieces.map((piece) => (
            <li key={piece.id}>
              <Link
                href={`/piece/${piece.id}`}
                className="block p-5 rounded-xl border border-grey-3 hover:border-indigo hover:shadow-sm transition-all"
              >
                {/* Atom badge */}
                {piece.atoms && (
                  <div className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-full bg-indigo-light text-indigo-dark text-xs font-medium">
                    🧬 {piece.atoms.name_zh}
                  </div>
                )}

                {/* Title */}
                <h2 className="font-semibold text-base sm:text-lg leading-snug mb-1.5">
                  {piece.title}
                </h2>

                {/* Hook */}
                {piece.hook && (
                  <p className="text-sm text-grey-1 leading-relaxed mb-3 line-clamp-2">
                    {piece.hook.replace(/\*/g, '')}
                  </p>
                )}

                {/* Meta */}
                <div className="flex items-center gap-2 text-xs text-grey-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded bg-grey-4">{piece.discipline}</span>
                  <span>·</span>
                  <span>{piece.reading_minutes} 分鐘</span>
                  <span>·</span>
                  <span>
                    {'●'.repeat(piece.difficulty)}
                    {'○'.repeat(5 - piece.difficulty)}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* Footer */}
      <footer className="mt-16 pt-6 border-t border-grey-3 text-xs text-grey-2 text-center">
        <p>v0 · {pieces.length} pieces · Powered by Supabase</p>
      </footer>
    </main>
  );
}
