'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics/posthog';

interface StickyAtomPillProps {
  atomName: string;
  pieceId: string;
}

export function StickyAtomPill({ atomName, pieceId }: StickyAtomPillProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past ~500px (Atom Hero Card area)
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => trackEvent('atom_cross_modal_open', { piece_id: pieceId, atom_name: atomName })}
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-white/95 backdrop-blur border border-indigo shadow-lg text-sm font-medium text-indigo-dark flex items-center gap-2 hover:bg-indigo-light transition-all"
    >
      🧬 {atomName}
      <span className="text-xs opacity-70">展開 →</span>
    </button>
  );
}
