'use client';

import Link from 'next/link';
import { trackEvent } from '@/lib/analytics/posthog';

export function FeedTabs({ activeTab }: { activeTab: 'new' | 'saved' }) {
  return (
    <nav className="flex border-b border-grey-3 mb-6">
      <Link
        href="/feed?tab=new"
        onClick={() => trackEvent('feed_tab_switch', { to_tab: 'new' })}
        className={[
          'px-5 py-3 text-sm font-semibold transition-all -mb-px border-b-2',
          activeTab === 'new'
            ? 'text-indigo border-indigo'
            : 'text-grey-1 border-transparent hover:text-black',
        ].join(' ')}
      >
        新推薦
      </Link>
      <Link
        href="/feed?tab=saved"
        onClick={() => trackEvent('feed_tab_switch', { to_tab: 'saved' })}
        className={[
          'px-5 py-3 text-sm font-semibold transition-all -mb-px border-b-2',
          activeTab === 'saved'
            ? 'text-indigo border-indigo'
            : 'text-grey-1 border-transparent hover:text-black',
        ].join(' ')}
      >
        我關注的 atom
      </Link>
    </nav>
  );
}
