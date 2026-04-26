'use client';

import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/analytics/posthog';

interface SwipeBarProps {
  pieceId: string;
  prevPieceId?: string;
  nextPieceId?: string;
  position: number;
  total: number;
}

export function SwipeBar({ pieceId, prevPieceId, nextPieceId, position, total }: SwipeBarProps) {
  const router = useRouter();

  const handleSkip = () => {
    trackEvent('piece_swipe', { piece_id: pieceId, direction: 'left' });
    if (prevPieceId) {
      router.push(`/piece/${prevPieceId}`);
    } else {
      router.push('/feed');
    }
  };

  const handleAdd = () => {
    trackEvent('piece_swipe', { piece_id: pieceId, direction: 'right' });
    trackEvent('atom_library_add', { piece_id: pieceId });
    if (nextPieceId) {
      router.push(`/piece/${nextPieceId}`);
    } else {
      router.push('/feed');
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 my-8 py-3 border-y border-grey-3">
      <button
        onClick={handleSkip}
        className="flex-1 px-4 py-2.5 rounded-full border border-grey-3 text-grey-1 font-medium hover:border-grey-2 hover:bg-grey-4 transition-all text-sm"
      >
        ← 略過
      </button>
      <span className="text-xs text-grey-2 font-medium px-2 whitespace-nowrap">
        第 {position}/{total}
      </span>
      <button
        onClick={handleAdd}
        className="flex-1 px-4 py-2.5 rounded-full bg-indigo text-white font-medium hover:bg-indigo-dark transition-all text-sm"
      >
        + 加入 ›
      </button>
    </div>
  );
}
