/**
 * Anonymous Session Management
 *
 * Allows users to interact with the app (read pieces, swipe, see recommendations)
 * WITHOUT creating an account first. Session persisted via httpOnly cookie.
 *
 * When user signs in, anon_session_id is preserved and linked to user_id
 * so trackEvent history continues seamlessly.
 */
import { cookies } from 'next/headers';

const ANON_COOKIE_NAME = 'atomly_anon_id';
const ANON_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

/**
 * Generate a UUID v4 (server-safe, no crypto.randomUUID dependency)
 */
function generateId(): string {
  // crypto.randomUUID is available in Node 19+ and Edge runtime
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback for older runtimes
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Read anon session ID from cookie. If absent, generate (does NOT set cookie —
 * use middleware for that since Server Components can't write cookies reliably).
 */
export async function getAnonSessionId(): Promise<string> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(ANON_COOKIE_NAME)?.value;
  if (existing) return existing;
  return generateId();
}

/**
 * For middleware use: ensure cookie is set.
 */
export function ensureAnonCookie(
  request: Request,
  response: Response,
): { sessionId: string; setCookie: boolean } {
  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`${ANON_COOKIE_NAME}=([^;]+)`));
  if (match) {
    return { sessionId: match[1], setCookie: false };
  }
  const sessionId = generateId();
  return { sessionId, setCookie: true };
}

export const ANON_SESSION_COOKIE = {
  name: ANON_COOKIE_NAME,
  maxAge: ANON_COOKIE_MAX_AGE,
};
