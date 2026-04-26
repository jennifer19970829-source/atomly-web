/**
 * PostHog Analytics Client (browser)
 *
 * Initialized once in app layout. Used everywhere via:
 *   import { trackEvent } from '@/lib/analytics/posthog';
 *   trackEvent('piece_view', { piece_id: 'xxx' });
 *
 * Events also dual-write to Supabase user_events table (Tier 4).
 */
'use client';

import posthog from 'posthog-js';

let initialized = false;

export function initPostHog() {
  if (typeof window === 'undefined') return;
  if (initialized) return;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com';

  if (!key) {
    console.warn('[posthog] NEXT_PUBLIC_POSTHOG_KEY missing — analytics disabled');
    return;
  }

  posthog.init(key, {
    api_host: host,
    capture_pageview: true,
    capture_pageleave: true,
    person_profiles: 'identified_only',
    autocapture: false, // we track explicitly
  });

  initialized = true;
}

export type AtomlyEvent =
  | 'app_open'
  | 'piece_view'
  | 'piece_swipe'
  | 'piece_mark'
  | 'piece_bookmark'
  | 'tag_click'
  | 'accordion_toggle'
  | 'theory_click'
  | 'case_click'
  | 'external_link_click'
  | 'atom_cross_modal_open'
  | 'atom_library_add'
  | 'auth_modal_shown'
  | 'auth_modal_skip'
  | 'auth_complete'
  | 'feed_tab_switch'
  | 'map_tab_switch';

export function trackEvent(event: AtomlyEvent, payload?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (!initialized) initPostHog();
  if (!initialized) return; // posthog init failed (no key)

  posthog.capture(event, payload);
}

export function identifyUser(userId: string, traits?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (!initialized) initPostHog();
  if (!initialized) return;

  posthog.identify(userId, traits);
}

export function resetUser() {
  if (typeof window === 'undefined') return;
  if (!initialized) return;
  posthog.reset();
}
