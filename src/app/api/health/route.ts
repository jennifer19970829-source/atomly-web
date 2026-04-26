import { NextResponse } from 'next/server';

/**
 * Health Check Endpoint
 *
 * Used by:
 * - Vercel deployment verification
 * - Future Sentry/uptime monitoring
 * - Manual sanity check after deploy
 *
 * Returns 200 + minimal JSON. Never errors (always returns).
 */
export const dynamic = 'force-dynamic';
export const runtime = 'edge';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      service: 'atomly-app',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'unknown',
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    },
  );
}
