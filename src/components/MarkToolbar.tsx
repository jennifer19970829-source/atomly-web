'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/analytics/posthog';
import type { MarkType } from '@/lib/supabase/types';

const MARKS: Array<{ type: MarkType | 'bookmark'; emoji: string; label: string; color: string }> = [
  { type: 'want_to_learn', emoji: '📚', label: '想學', color: 'indigo' },
  { type: 'not_interested', emoji: '🚫', label: '沒興趣', color: 'grey' },
  { type: 'mastered', emoji: '✅', label: '已掌握', color: 'green' },
  { type: 'bookmark', emoji: '♡', label: '收藏', color: 'red' },
];

export function MarkToolbar({ pieceId }: { pieceId: string }) {
  const [active, setActive] = useState<Set<string>>(new Set());

  const toggle = (mark: typeof MARKS[number]) => {
    const newActive = new Set(active);
    if (newActive.has(mark.type)) {
      newActive.delete(mark.type);
    } else {
      newActive.add(mark.type);
      // Mutually exclusive: 想學 / 沒興趣 / 已掌握 are exclusive
      if (mark.type !== 'bookmark') {
        ['want_to_learn', 'not_interested', 'mastered'].forEach((m) => {
          if (m !== mark.type) newActive.delete(m);
        });
      }
    }
    setActive(newActive);

    trackEvent(mark.type === 'bookmark' ? 'piece_bookmark' : 'piece_mark', {
      piece_id: pieceId,
      mark_type: mark.type,
      action: newActive.has(mark.type) ? 'add' : 'remove',
    });
  };

  return (
    <div className="grid grid-cols-4 gap-2 mb-6">
      {MARKS.map((mark) => {
        const isActive = active.has(mark.type);
        return (
          <button
            key={mark.type}
            onClick={() => toggle(mark)}
            className={[
              'flex flex-col items-center gap-1 py-3 px-2 rounded-lg border transition-all',
              isActive
                ? 'border-indigo bg-indigo-light text-indigo-dark'
                : 'border-grey-3 bg-white text-grey-1 hover:border-grey-2',
            ].join(' ')}
            aria-pressed={isActive}
          >
            <span className="text-xl">{mark.emoji}</span>
            <span className="text-xs font-medium">{mark.label}</span>
          </button>
        );
      })}
    </div>
  );
}
