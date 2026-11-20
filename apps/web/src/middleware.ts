import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from './i18n/routing';
import { buildCsp, newNonce } from './lib/csp';

const intl = createMiddleware(routing);

/**
 * Locale routing + a per-request CSP nonce. The nonce and the policy go into the request headers (next-intl
 * forwards them; Next.js reads the nonce from the CSP request header and puts it on its scripts; the layout
 * reads x-nonce for its own inline scripts) and the policy into the response.
 */
export default function middleware(request: NextRequest) {
  const nonce = newNonce();
  const csp = buildCsp(nonce, process.env.NODE_ENV === 'development');
  request.headers.set('x-nonce', nonce);
  request.headers.set('content-security-policy', csp);
  const response = intl(request);
  response.headers.set('Content-Security-Policy', csp);
  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|audio-cache|.*\\..*).*)'],
};
