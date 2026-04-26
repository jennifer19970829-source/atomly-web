/**
 * Piece Detail Page (Tier 3 full)
 *
 * Renders one piece with all interactive components:
 * - Brand bar + back link
 * - Mark Toolbar (4 buttons)
 * - Title + Hook
 * - Atom Hero Card
 * - Counter View (Munger inversion)
 * - Visualization (SVG renderer)
 * - DNA Chain (6 steps)
 * - Source meta + tags
 * - Content (markdown)
 * - References (collapsed)
 * - Inline Quiz
 * - Swipe Bar (next/prev)
 * - Sticky Atom Pill (scroll-triggered)
 */
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createServerClient } from '@/lib/supabase/server';
import type {
  Piece,
  Atom,
  DnaChain,
  ReferenceItem,
  SourceNews,
  CounterView as CounterViewData,
} from '@/lib/supabase/types';
import { MarkToolbar } from '@/components/MarkToolbar';
import { CounterView } from '@/components/CounterView';
import { Visualization } from '@/components/Visualization';
import { InlineQuiz } from '@/components/InlineQuiz';
import { SwipeBar } from '@/components/SwipeBar';
import { StickyAtomPill } from '@/components/StickyAtomPill';

type PieceWithAtom = Piece & { atoms: Atom | null };

export const dynamic = 'force-dynamic';

const DNA_STEPS = [
  { key: 'step1_event', icon: '📰', label: '事件' },
  { key: 'step2_observation', icon: '👁', label: '觀察' },
  { key: 'step3_pattern', icon: '🔁', label: '模式' },
  { key: 'step4_principle', icon: '🧬', label: '原則' },
  { key: 'step5_application', icon: '🌐', label: '其他應用' },
  { key: 'step6_counter', icon: '⚠️', label: '反例 / 限制' },
] as const;

async function getPieceWithNeighbors(id: string) {
  const supabase = await createServerClient();
  const { data: piece, error } = await supabase
    .from('pieces')
    .select('*, atoms(*)')
    .eq('id', id)
    .eq('status', 'published')
    .single();
  if (error || !piece) return null;

  // Get all published pieces in publish order to find neighbors
  const { data: allPieces } = await supabase
    .from('pieces')
    .select('id')
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  const list = allPieces ?? [];
  const idx = list.findIndex((p) => p.id === id);
  return {
    piece: piece as PieceWithAtom,
    prevPieceId: idx > 0 ? list[idx - 1].id : undefined,
    nextPieceId: idx < list.length - 1 ? list[idx + 1].id : undefined,
    position: idx + 1,
    total: list.length,
  };
}

export default async function PieceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getPieceWithNeighbors(id);
  if (!result) notFound();

  const { piece, prevPieceId, nextPieceId, position, total } = result;
  const dna = piece.dna_chain as DnaChain | null;
  const refs = (piece.references_data as ReferenceItem[] | null) ?? [];
  const source = piece.source_news as SourceNews | null;
  const counter = piece.counter_view as CounterViewData | null;
  const viz = piece.visualization as { type: string; caption: string; data: unknown } | null;

  return (
    <main className="min-h-dvh max-w-app mx-auto px-4 py-6 sm:px-6 sm:py-10">
      {/* Brand bar */}
      <header className="flex items-baseline justify-between mb-6">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Atomly<span className="text-indigo">.</span>
        </Link>
        <Link href="/feed" className="text-sm text-grey-1 hover:text-indigo">
          ← 回 Feed
        </Link>
      </header>

      {/* Mark Toolbar */}
      <MarkToolbar pieceId={piece.id} />

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold leading-tight mb-3">{piece.title}</h1>

      {/* Hook */}
      {piece.hook && (
        <blockquote className="border-l-4 border-indigo pl-4 italic text-grey-1 leading-relaxed mb-8">
          {piece.hook.replace(/\*/g, '')}
        </blockquote>
      )}

      {/* Atom Hero Card */}
      {piece.atoms && (
        <section className="rounded-2xl bg-indigo-light p-5 sm:p-6 mb-6">
          <div className="text-xs font-semibold text-indigo-dark uppercase tracking-wider mb-2">
            🧬 本篇 atom
          </div>
          <h2 className="text-xl font-bold text-indigo-dark mb-2">
            {piece.atoms.name_zh}
            {piece.atoms.name_en && (
              <span className="text-sm font-normal opacity-70 ml-2">({piece.atoms.name_en})</span>
            )}
          </h2>
          <p className="text-sm text-black leading-relaxed mb-3">{piece.atoms.definition}</p>
          {(piece.atoms.proposed_by || piece.atoms.proposed_year) && (
            <p className="text-xs text-grey-1">
              提出者：{piece.atoms.proposed_by}
              {piece.atoms.proposed_year && ` (${piece.atoms.proposed_year})`}
            </p>
          )}
        </section>
      )}

      {/* Visualization (if any) */}
      {viz && <Visualization spec={viz} />}

      {/* DNA Chain */}
      {dna && (
        <section className="mb-8">
          <h3 className="text-xs font-bold text-indigo uppercase tracking-wider mb-4">
            🪜 推理鏈
          </h3>
          <ol className="space-y-3">
            {DNA_STEPS.map((step, i) => {
              const text = dna[step.key];
              if (!text) return null;
              return (
                <li key={step.key} className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-grey-4 flex items-center justify-center text-sm">
                    {step.icon}
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="text-xs font-semibold text-grey-1 mb-0.5">
                      {i + 1}. {step.label}
                    </div>
                    <div className="text-sm text-black leading-relaxed">{text}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Source meta */}
      {source && (
        <section className="text-xs text-grey-2 mb-6 pb-6 border-b border-grey-3">
          📰 出處：
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo hover:underline"
          >
            {source.title}
          </a>{' '}
          · {source.publisher} · {source.published_at}
        </section>
      )}

      {/* Tags */}
      {piece.tags.length > 0 && (
        <section className="mb-8 flex flex-wrap gap-2">
          {piece.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full bg-grey-4 text-grey-1 text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </section>
      )}

      {/* Content */}
      <article className="max-w-none mb-8">
        {piece.content_md.split('\n\n').map((block, i) => {
          if (block.startsWith('## ')) {
            return (
              <h2 key={i} className="text-lg font-bold mt-8 mb-3">
                {block.slice(3)}
              </h2>
            );
          }
          if (block.startsWith('- ')) {
            return (
              <ul key={i} className="list-disc pl-6 mb-4 space-y-1">
                {block.split('\n').map((item, j) => (
                  <li key={j} className="text-base leading-relaxed">
                    {item.replace(/^- /, '')}
                  </li>
                ))}
              </ul>
            );
          }
          return (
            <p key={i} className="text-base leading-relaxed mb-4">
              {block.split(/(\*\*[^*]+\*\*)/g).map((seg, j) =>
                seg.startsWith('**') && seg.endsWith('**') ? (
                  <strong key={j}>{seg.slice(2, -2)}</strong>
                ) : (
                  seg
                ),
              )}
            </p>
          );
        })}
      </article>

      {/* Counter View — after content, before references */}
      {counter && <CounterView data={counter} />}

      {/* References */}
      {refs.length > 0 && (
        <details className="mb-8 group">
          <summary className="cursor-pointer flex items-center gap-2 text-sm text-grey-1 hover:text-indigo">
            <span className="group-open:rotate-90 inline-block transition-transform">▶</span>
            📎 參考來源 ({refs.length})
          </summary>
          <ul className="mt-3 space-y-2 pl-6">
            {refs.map((ref, i) => (
              <li key={i} className="text-xs text-grey-1 leading-relaxed">
                <span className="px-1.5 py-0.5 rounded bg-grey-4 text-grey-2 mr-1.5">
                  {ref.type}
                </span>
                <em>{ref.title}</em>
                {ref.author && ` — ${ref.author}`}
                {ref.year && ` (${ref.year})`}
              </li>
            ))}
          </ul>
        </details>
      )}

      {/* Inline Quiz */}
      <InlineQuiz pieceId={piece.id} />

      {/* Swipe Bar */}
      <SwipeBar
        pieceId={piece.id}
        prevPieceId={prevPieceId}
        nextPieceId={nextPieceId}
        position={position}
        total={total}
      />

      {/* Footer */}
      <footer className="pt-4 text-center text-xs text-grey-2">
        <Link href="/auth/sign-in" className="text-indigo hover:underline">
          登入收藏這篇 atom →
        </Link>
      </footer>

      {/* Sticky pill (appears on scroll) */}
      {piece.atoms && <StickyAtomPill atomName={piece.atoms.name_zh} pieceId={piece.id} />}
    </main>
  );
}
