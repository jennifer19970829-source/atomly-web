'use client';

import { useEffect } from 'react';
import { initPostHog, trackEvent } from '@/lib/analytics/posthog';

/**
 * AnalyticsProvider
 *
 * Mount once in root layout. Initializes PostHog + emits app_open.
 */
export function AnalyticsProvider() {
  useEffect(() => {
    initPostHog();
    trackEvent('app_open', {
      timestamp: new Date().toISOString(),
      referrer: typeof document !== 'undefined' ? document.referrer : null,
    });
  }, []);

  return null;
}
